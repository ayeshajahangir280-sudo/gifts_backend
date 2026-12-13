import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { createHmac, randomUUID, timingSafeEqual, randomBytes } from "node:crypto";
import { join, basename, extname } from "node:path";
import { read, write, PUBLIC_DIR, PRIVATE_DIR } from "./store.mjs";

const PORT = Number(process.env.PORT || 4000);
const PASSWORD = process.env.ADMIN_PASSWORD;
if (!PASSWORD || PASSWORD.length < 10) {
  console.error("Set ADMIN_PASSWORD (10+ characters) in backend/.env");
  process.exit(1);
}
const ORIGINS = (process.env.SITE_ORIGIN || "http://localhost:3000,https://giftsadmin.vercel.app,https://giftsfrontend.vercel.app")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""));
const SECRET = randomBytes(32);
const ADMIN = join(import.meta.dirname, "..", "admin");

class Bad extends Error { constructor(msg, status = 400) { super(msg); this.status = status; } }

const sign = (exp) => `${exp}.${createHmac("sha256", SECRET).update(String(exp)).digest("hex")}`;
const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
const isAdmin = (req) => {
  const t = (req.headers.authorization || "").replace("Bearer ", "");
  const exp = Number(t.split(".")[0]);
  return exp > Date.now() && same(t, sign(exp));
};

const hits = new Map();
function limit(req, key, max) {
  const k = key + req.socket.remoteAddress, now = Date.now();
  const list = (hits.get(k) || []).filter((t) => now - t < 600000);
  if (list.length >= max) throw new Bad("Too many attempts. Try again in a few minutes.", 429);
  hits.set(k, [...list, now]);
}

async function body(req, max = 20e6) {
  const chunks = []; let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > max) throw new Bad("File is too large", 413);
    chunks.push(c);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString() || "{}"); } catch { throw new Bad("Invalid request"); }
}

// Accept only real PNG, JPG and font files, checked by their first bytes. SVG is refused.
const IMAGES = { png: "89504e47", jpg: "ffd8ff" };
const FONTS = { ttf: "00010000", otf: "4f54544f", woff: "774f4646", woff2: "774f4632" };
async function saveFile(dataUrl, dir, types = IMAGES, max = 6e6) {
  const buf = Buffer.from(String(dataUrl).split(",")[1] || "", "base64");
  const head = buf.subarray(0, 4).toString("hex");
  const ext = Object.keys(types).find((k) => head.startsWith(types[k]));
  if (!ext) throw new Bad(`Only ${Object.keys(types).join(", ")} files are allowed`);
  if (buf.length > max) throw new Bad("File is too large", 413);
  const name = `${randomUUID()}.${ext}`;
  await writeFile(join(dir, name), buf);
  return name;
}

const str = (v, max) => String(v ?? "").trim().slice(0, max);
const hex = (v) => { if (!/^#[0-9a-f]{6}$/i.test(v)) throw new Bad("Invalid colour"); return v.toLowerCase(); };
const num = (v, lo, hi) => Math.min(hi, Math.max(lo, Number(v) || 0));

const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg",
  ".ttf": "font/ttf", ".otf": "font/otf", ".woff": "font/woff", ".woff2": "font/woff2" };
async function sendFile(res, dir, name) {
  try {
    const data = await readFile(join(dir, basename(name)));
    res.writeHead(200, { "Content-Type": MIME[extname(name)] || "application/octet-stream", "X-Content-Type-Options": "nosniff" });
    res.end(data);
  } catch { throw new Bad("Not found", 404); }
}
const json = (res, data, status = 200) => { res.writeHead(status, { "Content-Type": "application/json" }); res.end(JSON.stringify(data)); };

async function createOrder(req) {
  limit(req, "order", 10);
  const b = await body(req), db = read();
  const product = db.products.find((p) => p.id === b.productId && p.active);
  if (!product) throw new Bad("Product not available");
  if (!product.colors.includes(b.color)) throw new Bad("Colour not available");
  if (!product.sizes.includes(b.size)) throw new Bad("Size not available");
  const font = db.fonts.find((f) => f.id === b.fontId && f.active);
  if (!font) throw new Bad("Font not available");
  const customer = { name: str(b.customer?.name, 80), phone: str(b.customer?.phone, 30), address: str(b.customer?.address, 300) };
  if (!customer.name || customer.phone.replace(/\D/g, "").length < 7) throw new Bad("Name and phone number are required");
  const qty = Math.round(num(b.qty, 1, 100));
  const files = {
    preview: await saveFile(b.preview, PRIVATE_DIR),
    print: await saveFile(b.print, PRIVATE_DIR, IMAGES, 10e6),
    upload: b.upload ? await saveFile(b.upload, PRIVATE_DIR) : null,
  };
  const order = {
    id: randomUUID().slice(0, 8).toUpperCase(), createdAt: new Date().toISOString(), status: "new",
    productId: product.id, productName: product.name, color: b.color, size: b.size, qty, price: product.price * qty,
    designId: db.designs.some((d) => d.id === b.designId) ? b.designId : null,
    text: str(b.text, 30), font: font.family, textColor: hex(b.textColor), note: str(b.note, 600), customer, files,
  };
  db.orders.unshift(order); write();
  return { id: order.id };
}

async function admin(req, res, path) {
  const db = read();
  const [, , , kind, id] = path.split("/"); // /api/admin/<kind>/<id>
  if (kind === "data") return json(res, db);
  if (kind === "file") return sendFile(res, PRIVATE_DIR, id);
  const list = { products: db.products, designs: db.designs, fonts: db.fonts, orders: db.orders, items: db.items }[kind];
  if (!list) throw new Bad("Not found", 404);
  const item = list.find((x) => x.id === id);
  if (req.method === "DELETE") {
    if (!item) throw new Bad("Not found", 404);
    list.splice(list.indexOf(item), 1); write(); return json(res, { ok: true });
  }
  const b = await body(req);
  if (kind === "orders") {
    if (!item || !["new", "confirmed", "printing", "delivered", "cancelled"].includes(b.status)) throw new Bad("Invalid status");
    item.status = b.status;
  } else if (kind === "items") {
    if (item) item.active = !!b.active;
    else {
      const product = db.products.find((p) => p.id === b.product)?.id;
      const theme = str(b.theme, 40).replace(/[^a-z0-9_]/gi, "");
      const number = Math.round(num(b.number, 1, 9999));
      if (!product || !theme) throw new Bad("Unknown product folder");
      const newId = `${product}-${theme}-${number}`;
      const entry = { id: newId, product, theme, number, image: await saveFile(b.image, PUBLIC_DIR), active: true };
      const at = db.items.findIndex((x) => x.id === newId); // importing again replaces the picture
      if (at < 0) db.items.push(entry); else db.items[at] = entry;
    }
  } else if (kind === "products") {
    const p = item || { id: randomUUID(), template: null, photo: null, area: { x: 300, y: 300, w: 400, h: 400 } };
    p.name = str(b.name, 60); p.price = num(b.price, 0, 100000); p.active = !!b.active;
    p.sizes = String(b.sizes).split(",").map((s) => str(s, 20)).filter(Boolean);
    p.colors = String(b.colors).split(",").map((s) => hex(s.trim()));
    p.area = { x: num(b.area.x, 0, 1000), y: num(b.area.y, 0, 1000), w: num(b.area.w, 20, 1000), h: num(b.area.h, 20, 1000) };
    if (b.photo) p.photo = await saveFile(b.photo, PUBLIC_DIR);
    if (!p.name || !p.sizes.length || (!p.photo && !p.template)) throw new Bad("Name, sizes and a blank photo are required");
    if (!item) list.push(p);
  } else if (kind === "designs") {
    const d = item || { id: randomUUID(), motif: null, image: null };
    d.theme = str(b.theme, 40) || "other"; d.text = str(b.text, 30); d.color = hex(b.color); d.active = !!b.active;
    if (b.image) { d.image = await saveFile(b.image, PUBLIC_DIR); d.motif = null; }
    if (!d.image && !d.motif) throw new Bad("Upload a design image");
    if (!item) list.push(d);
  } else {
    const f = item || { id: randomUUID(), file: null };
    f.family = str(b.family, 50).replace(/[^\p{L}\p{N} -]/gu, ""); f.active = !!b.active;
    if (b.fontFile) f.file = await saveFile(b.fontFile, PUBLIC_DIR, FONTS, 2e6);
    if (!f.family) throw new Bad("Font name is required");
    if (!item) list.push(f);
  }
  write(); json(res, { ok: true });
}

createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://x").pathname;
    const origin = req.headers.origin;
    if (ORIGINS.includes(origin)) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    }
    if (req.method === "OPTIONS") return res.writeHead(204).end();
    if (path === "/api/catalog") {
      const db = read(), on = (x) => x.active;
      return json(res, { products: db.products.filter(on), designs: db.designs.filter(on), fonts: db.fonts.filter(on), items: db.items.filter(on), motifs: db.motifs });
    }
    if (path === "/api/orders" && req.method === "POST") return json(res, await createOrder(req), 201);
    if (path === "/api/login" && req.method === "POST") {
      limit(req, "login", 8);
      const { password } = await body(req, 1000);
      if (!same(sign0(password), sign0(PASSWORD))) throw new Bad("Wrong password", 401);
      return json(res, { token: sign(Date.now() + 8 * 3600e3) });
    }
    if (path.startsWith("/api/admin/")) {
      if (!isAdmin(req)) throw new Bad("Please sign in", 401);
      return await admin(req, res, path);
    }
    if (path.startsWith("/files/")) {
      // fonts and images are drawn on the website's canvas, so they must be readable cross-origin
      res.setHeader("Access-Control-Allow-Origin", "*");
      return await sendFile(res, PUBLIC_DIR, path);
    }
    if (path === "/admin") return res.writeHead(302, { Location: "/admin/" }).end();
    if (path.startsWith("/admin/")) return await sendFile(res, ADMIN, path === "/admin/" ? "index.html" : path);
    throw new Bad("Not found", 404);
  } catch (e) {
    if (!e.status) console.error(e);
    json(res, { error: e.status ? e.message : "Something went wrong" }, e.status || 500);
  }
}).listen(PORT, () => console.log(`Backend on http://localhost:${PORT}  Admin: http://localhost:${PORT}/admin/`));

function sign0(v) { return createHmac("sha256", SECRET).update(String(v)).digest("hex"); }
