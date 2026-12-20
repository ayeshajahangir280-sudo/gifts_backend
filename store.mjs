// All data access goes through this file. To move to a real database, replace read() and write().
import { readFileSync, writeFileSync, renameSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

export const DATA = join(import.meta.dirname, "data");
export const PUBLIC_DIR = join(DATA, "public"); // blank photos, designs, fonts
export const PRIVATE_DIR = join(DATA, "private"); // customer uploads and order files
for (const d of [PUBLIC_DIR, PRIVATE_DIR]) mkdirSync(d, { recursive: true });
const FILE = join(DATA, "db.json");
if (!existsSync(FILE)) writeFileSync(FILE, readFileSync(join(import.meta.dirname, "seed.json")));
let db = JSON.parse(readFileSync(FILE, "utf8"));

db.items ||= []; // ready-made product pictures, imported in the admin panel
export const read = () => db;
export function write() {
  writeFileSync(FILE + ".tmp", JSON.stringify(db));
  renameSync(FILE + ".tmp", FILE);
}

// One-off catalogue updates. Each runs once and is recorded in db.migrations, so admin edits made later are kept.
const NEW_YEAR_MOTIFS = {
  fireworks: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"-10 -10 420 420\"><line x1=\"233.6\" y1=\"165.0\" x2=\"320.0\" y2=\"165.0\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"336.8\" cy=\"165.0\" r=\"7\" fill=\"#f4b400\"/><line x1=\"231.0\" y1=\"177.9\" x2=\"310.9\" y2=\"210.9\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"326.4\" cy=\"217.4\" r=\"7\" fill=\"#f4b400\"/><line x1=\"223.8\" y1=\"188.8\" x2=\"284.9\" y2=\"249.9\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"296.7\" cy=\"261.7\" r=\"7\" fill=\"#f4b400\"/><line x1=\"212.9\" y1=\"196.0\" x2=\"245.9\" y2=\"275.9\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"252.4\" cy=\"291.4\" r=\"7\" fill=\"#f4b400\"/><line x1=\"200.0\" y1=\"198.6\" x2=\"200.0\" y2=\"285.0\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"200.0\" cy=\"301.8\" r=\"7\" fill=\"#f4b400\"/><line x1=\"187.1\" y1=\"196.0\" x2=\"154.1\" y2=\"275.9\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"147.6\" cy=\"291.4\" r=\"7\" fill=\"#f4b400\"/><line x1=\"176.2\" y1=\"188.8\" x2=\"115.1\" y2=\"249.9\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"103.3\" cy=\"261.7\" r=\"7\" fill=\"#f4b400\"/><line x1=\"169.0\" y1=\"177.9\" x2=\"89.1\" y2=\"210.9\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"73.6\" cy=\"217.4\" r=\"7\" fill=\"#f4b400\"/><line x1=\"166.4\" y1=\"165.0\" x2=\"80.0\" y2=\"165.0\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"63.2\" cy=\"165.0\" r=\"7\" fill=\"#f4b400\"/><line x1=\"169.0\" y1=\"152.1\" x2=\"89.1\" y2=\"119.1\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"73.6\" cy=\"112.6\" r=\"7\" fill=\"#f4b400\"/><line x1=\"176.2\" y1=\"141.2\" x2=\"115.1\" y2=\"80.1\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"103.3\" cy=\"68.3\" r=\"7\" fill=\"#f4b400\"/><line x1=\"187.1\" y1=\"134.0\" x2=\"154.1\" y2=\"54.1\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"147.6\" cy=\"38.6\" r=\"7\" fill=\"#f4b400\"/><line x1=\"200.0\" y1=\"131.4\" x2=\"200.0\" y2=\"45.0\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"200.0\" cy=\"28.2\" r=\"7\" fill=\"#f4b400\"/><line x1=\"212.9\" y1=\"134.0\" x2=\"245.9\" y2=\"54.1\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"252.4\" cy=\"38.6\" r=\"7\" fill=\"#f4b400\"/><line x1=\"223.8\" y1=\"141.2\" x2=\"284.9\" y2=\"80.1\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"296.7\" cy=\"68.3\" r=\"7\" fill=\"#f4b400\"/><line x1=\"231.0\" y1=\"152.1\" x2=\"310.9\" y2=\"119.1\" stroke=\"#f4b400\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"326.4\" cy=\"112.6\" r=\"7\" fill=\"#f4b400\"/><line x1=\"101.8\" y1=\"300.0\" x2=\"145.0\" y2=\"300.0\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"153.4\" cy=\"300.0\" r=\"7\" fill=\"#c8102e\"/><line x1=\"98.6\" y1=\"309.9\" x2=\"133.5\" y2=\"335.3\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"140.3\" cy=\"340.2\" r=\"7\" fill=\"#c8102e\"/><line x1=\"90.2\" y1=\"316.0\" x2=\"103.5\" y2=\"357.1\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"106.1\" cy=\"365.1\" r=\"7\" fill=\"#c8102e\"/><line x1=\"79.8\" y1=\"316.0\" x2=\"66.5\" y2=\"357.1\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"63.9\" cy=\"365.1\" r=\"7\" fill=\"#c8102e\"/><line x1=\"71.4\" y1=\"309.9\" x2=\"36.5\" y2=\"335.3\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"29.7\" cy=\"340.2\" r=\"7\" fill=\"#c8102e\"/><line x1=\"68.2\" y1=\"300.0\" x2=\"25.0\" y2=\"300.0\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"16.6\" cy=\"300.0\" r=\"7\" fill=\"#c8102e\"/><line x1=\"71.4\" y1=\"290.1\" x2=\"36.5\" y2=\"264.7\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"29.7\" cy=\"259.8\" r=\"7\" fill=\"#c8102e\"/><line x1=\"79.8\" y1=\"284.0\" x2=\"66.5\" y2=\"242.9\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"63.9\" cy=\"234.9\" r=\"7\" fill=\"#c8102e\"/><line x1=\"90.2\" y1=\"284.0\" x2=\"103.5\" y2=\"242.9\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"106.1\" cy=\"234.9\" r=\"7\" fill=\"#c8102e\"/><line x1=\"98.6\" y1=\"290.1\" x2=\"133.5\" y2=\"264.7\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"140.3\" cy=\"259.8\" r=\"7\" fill=\"#c8102e\"/><line x1=\"335.4\" y1=\"305.0\" x2=\"375.0\" y2=\"305.0\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"382.7\" cy=\"305.0\" r=\"7\" fill=\"#3498db\"/><line x1=\"332.5\" y1=\"314.1\" x2=\"364.5\" y2=\"337.3\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"370.7\" cy=\"341.9\" r=\"7\" fill=\"#3498db\"/><line x1=\"324.8\" y1=\"319.6\" x2=\"337.0\" y2=\"357.3\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"339.4\" cy=\"364.6\" r=\"7\" fill=\"#3498db\"/><line x1=\"315.2\" y1=\"319.6\" x2=\"303.0\" y2=\"357.3\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"300.6\" cy=\"364.6\" r=\"7\" fill=\"#3498db\"/><line x1=\"307.5\" y1=\"314.1\" x2=\"275.5\" y2=\"337.3\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"269.3\" cy=\"341.9\" r=\"7\" fill=\"#3498db\"/><line x1=\"304.6\" y1=\"305.0\" x2=\"265.0\" y2=\"305.0\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"257.3\" cy=\"305.0\" r=\"7\" fill=\"#3498db\"/><line x1=\"307.5\" y1=\"295.9\" x2=\"275.5\" y2=\"272.7\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"269.3\" cy=\"268.1\" r=\"7\" fill=\"#3498db\"/><line x1=\"315.2\" y1=\"290.4\" x2=\"303.0\" y2=\"252.7\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"300.6\" cy=\"245.4\" r=\"7\" fill=\"#3498db\"/><line x1=\"324.8\" y1=\"290.4\" x2=\"337.0\" y2=\"252.7\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"339.4\" cy=\"245.4\" r=\"7\" fill=\"#3498db\"/><line x1=\"332.5\" y1=\"295.9\" x2=\"364.5\" y2=\"272.7\" stroke=\"#3498db\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"370.7\" cy=\"268.1\" r=\"7\" fill=\"#3498db\"/></svg>",
  clock: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"-10 -10 420 420\"><circle cx=\"200\" cy=\"210\" r=\"165\" fill=\"#f4b400\" stroke=\"#2b2b2b\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"210\" r=\"150\" fill=\"#ffffff\" stroke=\"#2b2b2b\" stroke-width=\"5\"/><line x1=\"320.0\" y1=\"210.0\" x2=\"340.0\" y2=\"210.0\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"303.9\" y1=\"270.0\" x2=\"321.2\" y2=\"280.0\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"260.0\" y1=\"313.9\" x2=\"270.0\" y2=\"331.2\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"200.0\" y1=\"330.0\" x2=\"200.0\" y2=\"350.0\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"140.0\" y1=\"313.9\" x2=\"130.0\" y2=\"331.2\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"96.1\" y1=\"270.0\" x2=\"78.8\" y2=\"280.0\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"80.0\" y1=\"210.0\" x2=\"60.0\" y2=\"210.0\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"96.1\" y1=\"150.0\" x2=\"78.8\" y2=\"140.0\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"140.0\" y1=\"106.1\" x2=\"130.0\" y2=\"88.8\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"200.0\" y1=\"90.0\" x2=\"200.0\" y2=\"70.0\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"260.0\" y1=\"106.1\" x2=\"270.0\" y2=\"88.8\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"303.9\" y1=\"150.0\" x2=\"321.2\" y2=\"140.0\" stroke=\"#2b2b2b\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"210\" x2=\"190\" y2=\"110\" stroke=\"#1f4e9b\" stroke-width=\"14\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"210\" x2=\"200\" y2=\"85\" stroke=\"#c8102e\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"210\" r=\"14\" fill=\"#2b2b2b\"/></svg>",
};
const NEW_YEAR_DESIGNS = [
  {"id": "new_year_7", "theme": "new_year", "motif": "fireworks", "text": "Happy New Year 2027", "color": "#1f4e9b", "active": true},
  {"id": "new_year_8", "theme": "new_year", "motif": "clock", "text": "Countdown Crew", "color": "#1f4e9b", "active": true},
  {"id": "new_year_9", "theme": "new_year", "motif": "fireworks", "text": "Cheers to 2027", "color": "#b8860b", "active": true},
  {"id": "new_year_10", "theme": "new_year", "motif": "clock", "text": "Make It Count", "color": "#c8102e", "active": true},
  {"id": "new_year_11", "theme": "new_year", "motif": "stars", "text": "Dream Big in 2027", "color": "#1f4e9b", "active": true},
  {"id": "new_year_12", "theme": "new_year", "motif": "fireworks", "text": "New Year Vibes", "color": "#c8102e", "active": true},
];
const MIGRATIONS = {
  "2026-12-new-year": () => {
    const mug = db.products.find((p) => p.id === "mugs");
    if (mug) mug.colors = ["#ffffff"]; // mugs are white only
    for (const d of db.designs) if (d.theme === "christmas") d.active = false;
    Object.assign(db.motifs, NEW_YEAR_MOTIFS);
    for (const d of NEW_YEAR_DESIGNS) if (!db.designs.some((x) => x.id === d.id)) db.designs.push(d);
  },
};
// New products (tote bag, hoodie, diary) and a "cute" design theme.
const CUTE_MOTIFS = {
  "cute_heart": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"-10 -10 420 420\"><path d=\"M200 350 C60 260 20 170 70 110 C115 60 180 75 200 125 C220 75 285 60 330 110 C380 170 340 260 200 350Z\" fill=\"#ff6b9a\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"110\" cy=\"125\" rx=\"22\" ry=\"12\" fill=\"#fff\" opacity=\"0.7\" transform=\"rotate(-35 110 125)\"/><circle cx=\"172.0\" cy=\"195\" r=\"9.0\" fill=\"#2b2b2b\"/><circle cx=\"228.0\" cy=\"195\" r=\"9.0\" fill=\"#2b2b2b\"/><circle cx=\"175.0\" cy=\"192.0\" r=\"3.0\" fill=\"#fff\"/><circle cx=\"231.0\" cy=\"192.0\" r=\"3.0\" fill=\"#fff\"/><ellipse cx=\"152.0\" cy=\"215.0\" rx=\"13.0\" ry=\"8.0\" fill=\"#ffc2d4\" opacity=\"0.8\"/><ellipse cx=\"248.0\" cy=\"215.0\" rx=\"13.0\" ry=\"8.0\" fill=\"#ffc2d4\" opacity=\"0.8\"/><path d=\"M188.0 213.0 Q200 227.0 212.0 213.0\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
  "rainbow": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"-10 -10 420 420\"><path d=\"M40 290 A160 160 0 0 1 360 290\" fill=\"none\" stroke=\"#ff6b6b\" stroke-width=\"30\"/><path d=\"M68 290 A132 132 0 0 1 332 290\" fill=\"none\" stroke=\"#ffb347\" stroke-width=\"30\"/><path d=\"M96 290 A104 104 0 0 1 304 290\" fill=\"none\" stroke=\"#ffe066\" stroke-width=\"30\"/><path d=\"M124 290 A76 76 0 0 1 276 290\" fill=\"none\" stroke=\"#7bd389\" stroke-width=\"30\"/><path d=\"M152 290 A48 48 0 0 1 248 290\" fill=\"none\" stroke=\"#6ec6ff\" stroke-width=\"30\"/><g fill=\"#fff\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 300 a35 35 0 0 1 45 -40 a40 40 0 0 1 70 10 a30 30 0 0 1 10 60 h-110 a30 30 0 0 1 -15 -30z\"/><path d=\"M255 300 a35 35 0 0 1 45 -40 a40 40 0 0 1 70 10 a30 30 0 0 1 10 60 h-110 a30 30 0 0 1 -15 -30z\"/></g></svg>",
  "cat": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"-10 -10 420 420\"><path d=\"M80 150 L95 45 L170 105 Q200 98 230 105 L305 45 L320 150 Q350 230 300 300 Q200 365 100 300 Q50 230 80 150Z\" fill=\"#ffb366\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M108 80 L118 125 L150 105Z M292 80 L282 125 L250 105Z\" fill=\"#ff8fab\"/><circle cx=\"169.2\" cy=\"205\" r=\"9.9\" fill=\"#2b2b2b\"/><circle cx=\"230.8\" cy=\"205\" r=\"9.9\" fill=\"#2b2b2b\"/><circle cx=\"172.5\" cy=\"201.7\" r=\"3.3000000000000003\" fill=\"#fff\"/><circle cx=\"234.1\" cy=\"201.7\" r=\"3.3000000000000003\" fill=\"#fff\"/><ellipse cx=\"147.2\" cy=\"227.0\" rx=\"14.3\" ry=\"8.8\" fill=\"#ff8fab\" opacity=\"0.8\"/><ellipse cx=\"252.8\" cy=\"227.0\" rx=\"14.3\" ry=\"8.8\" fill=\"#ff8fab\" opacity=\"0.8\"/><path d=\"M186.8 224.8 Q200 240.2 213.2 224.8\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M200 225 l-8 -8 h16z\" fill=\"#ff6b9a\"/><g stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"4\"><path d=\"M60 215 h60 M65 240 l55 -10 M340 215 h-60 M335 240 l-55 -10\"/></g></svg>",
  "bear": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"-10 -10 420 420\"><g fill=\"#a86b45\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"95\" cy=\"95\" r=\"48\"/><circle cx=\"305\" cy=\"95\" r=\"48\"/><circle cx=\"200\" cy=\"215\" r=\"150\"/></g><circle cx=\"95\" cy=\"95\" r=\"24\" fill=\"#e7b38f\"/><circle cx=\"305\" cy=\"95\" r=\"24\" fill=\"#e7b38f\"/><ellipse cx=\"200\" cy=\"265\" rx=\"62\" ry=\"48\" fill=\"#f3d2b5\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"200\" cy=\"243\" rx=\"20\" ry=\"14\" fill=\"#2b2b2b\"/><circle cx=\"145\" cy=\"190\" r=\"12\" fill=\"#2b2b2b\"/><circle cx=\"255\" cy=\"190\" r=\"12\" fill=\"#2b2b2b\"/><ellipse cx=\"115\" cy=\"235\" rx=\"18\" ry=\"11\" fill=\"#ff8fab\" opacity=\"0.8\"/><ellipse cx=\"285\" cy=\"235\" rx=\"18\" ry=\"11\" fill=\"#ff8fab\" opacity=\"0.8\"/><path d=\"M185 285 Q200 298 215 285\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
  "daisy": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"-10 -10 420 420\"><ellipse cx=\"200\" cy=\"95\" rx=\"42\" ry=\"80\" fill=\"#ffffff\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"rotate(0 200 200)\"/><ellipse cx=\"200\" cy=\"95\" rx=\"42\" ry=\"80\" fill=\"#ffffff\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"rotate(45 200 200)\"/><ellipse cx=\"200\" cy=\"95\" rx=\"42\" ry=\"80\" fill=\"#ffffff\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"rotate(90 200 200)\"/><ellipse cx=\"200\" cy=\"95\" rx=\"42\" ry=\"80\" fill=\"#ffffff\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"rotate(135 200 200)\"/><ellipse cx=\"200\" cy=\"95\" rx=\"42\" ry=\"80\" fill=\"#ffffff\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"rotate(180 200 200)\"/><ellipse cx=\"200\" cy=\"95\" rx=\"42\" ry=\"80\" fill=\"#ffffff\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"rotate(225 200 200)\"/><ellipse cx=\"200\" cy=\"95\" rx=\"42\" ry=\"80\" fill=\"#ffffff\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"rotate(270 200 200)\"/><ellipse cx=\"200\" cy=\"95\" rx=\"42\" ry=\"80\" fill=\"#ffffff\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"rotate(315 200 200)\"/><circle cx=\"200\" cy=\"200\" r=\"78\" fill=\"#ffd43b\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"173.4\" cy=\"195\" r=\"8.549999999999999\" fill=\"#2b2b2b\"/><circle cx=\"226.6\" cy=\"195\" r=\"8.549999999999999\" fill=\"#2b2b2b\"/><circle cx=\"176.25\" cy=\"192.15\" r=\"2.8499999999999996\" fill=\"#fff\"/><circle cx=\"229.45\" cy=\"192.15\" r=\"2.8499999999999996\" fill=\"#fff\"/><ellipse cx=\"154.4\" cy=\"214.0\" rx=\"12.35\" ry=\"7.6\" fill=\"#ff8f6b\" opacity=\"0.8\"/><ellipse cx=\"245.6\" cy=\"214.0\" rx=\"12.35\" ry=\"7.6\" fill=\"#ff8f6b\" opacity=\"0.8\"/><path d=\"M188.6 212.1 Q200 225.4 211.4 212.1\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
  "star_face": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"-10 -10 420 420\"><path d=\"M200 25 L248 140 L372 148 L277 228 L307 350 L200 285 L93 350 L123 228 L28 148 L152 140Z\" fill=\"#ffd43b\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"174.8\" cy=\"205\" r=\"8.1\" fill=\"#2b2b2b\"/><circle cx=\"225.2\" cy=\"205\" r=\"8.1\" fill=\"#2b2b2b\"/><circle cx=\"177.5\" cy=\"202.3\" r=\"2.7\" fill=\"#fff\"/><circle cx=\"227.9\" cy=\"202.3\" r=\"2.7\" fill=\"#fff\"/><ellipse cx=\"156.8\" cy=\"223.0\" rx=\"11.700000000000001\" ry=\"7.2\" fill=\"#ff9f43\" opacity=\"0.8\"/><ellipse cx=\"243.2\" cy=\"223.0\" rx=\"11.700000000000001\" ry=\"7.2\" fill=\"#ff9f43\" opacity=\"0.8\"/><path d=\"M189.2 221.2 Q200 233.8 210.8 221.2\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"
};
const NEW_PRODUCTS = [
  {
    "id": "tote_bags",
    "name": "Tote bag",
    "price": 0,
    "sizes": [
      "Standard"
    ],
    "colors": [
      "#ffffff",
      "#f3ead8",
      "#1f1f1f"
    ],
    "area": {
      "x": 300,
      "y": 420,
      "w": 400,
      "h": 400
    },
    "template": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1000\" height=\"1000\"><path d=\"M370 300 Q370 110 500 110 Q630 110 630 300\" fill=\"none\" stroke=\"#777\" stroke-width=\"44\"/><path d=\"M370 300 Q370 110 500 110 Q630 110 630 300\" fill=\"none\" stroke=\"COLOR\" stroke-width=\"34\"/><path d=\"M210 290 L790 290 L815 910 L185 910Z\" fill=\"COLOR\" stroke=\"#777\" stroke-width=\"4\" stroke-linejoin=\"round\"/></svg>",
    "photo": null,
    "active": true
  },
  {
    "id": "hoodies",
    "name": "Hoodie",
    "price": 0,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "#ffffff",
      "#1f1f1f",
      "#1f2a56",
      "#c8102e",
      "#145a32",
      "#2f6fd1",
      "#f7a8b8",
      "#f4b400",
      "#9aa0a6",
      "#6b3f8f"
    ],
    "area": {
      "x": 320,
      "y": 330,
      "w": 360,
      "h": 400
    },
    "template": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1000\" height=\"1000\"><path d=\"M360 170 Q500 30 640 170 L800 230 Q880 260 900 360 L950 820 L840 840 L780 480 L770 920 Q500 950 230 920 L220 480 L160 840 L50 820 L100 360 Q120 260 200 230Z\" fill=\"COLOR\" stroke=\"#777\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M360 170 Q500 320 640 170\" fill=\"none\" stroke=\"#777\" stroke-width=\"4\" stroke-linejoin=\"round\"/></svg>",
    "photo": null,
    "active": true
  },
  {
    "id": "diaries",
    "name": "Diary",
    "price": 0,
    "sizes": [
      "A5"
    ],
    "colors": [
      "#ffffff",
      "#f3ead8",
      "#f7a8b8",
      "#9ad1f5",
      "#1f1f1f"
    ],
    "area": {
      "x": 330,
      "y": 250,
      "w": 380,
      "h": 500
    },
    "template": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1000\" height=\"1000\"><rect x=\"230\" y=\"90\" width=\"540\" height=\"820\" rx=\"18\" fill=\"COLOR\" stroke=\"#777\" stroke-width=\"4\" stroke-linejoin=\"round\"/><rect x=\"232\" y=\"92\" width=\"48\" height=\"816\" fill=\"#000\" opacity=\"0.08\"/></svg>",
    "photo": null,
    "active": true
  }
];
const CUTE_DESIGNS = [
  {"id": "cute_1", "theme": "cute", "motif": "cute_heart", "text": "Love You Lots", "color": "#d63384", "active": true},
  {"id": "cute_2", "theme": "cute", "motif": "rainbow", "text": "Good Vibes Only", "color": "#5b3553", "active": true},
  {"id": "cute_3", "theme": "cute", "motif": "cat", "text": "Cat Mom", "color": "#e67828", "active": true},
  {"id": "cute_4", "theme": "cute", "motif": "bear", "text": "Beary Special", "color": "#8b5a3c", "active": true},
  {"id": "cute_5", "theme": "cute", "motif": "daisy", "text": "Stay Cute", "color": "#5b3553", "active": true},
  {"id": "cute_6", "theme": "cute", "motif": "star_face", "text": "Little Star", "color": "#1f4e9b", "active": true},
  {"id": "cute_7", "theme": "cute", "motif": "daisy", "text": "Hello Sunshine", "color": "#e67828", "active": true},
  {"id": "cute_8", "theme": "cute", "motif": "cat", "text": "Purrfect Day", "color": "#d63384", "active": true},
];
MIGRATIONS["2026-12-cute-products"] = () => {
  Object.assign(db.motifs, CUTE_MOTIFS);
  for (const p of NEW_PRODUCTS) if (!db.products.some((x) => x.id === p.id)) db.products.push(p);
  for (const d of CUTE_DESIGNS) if (!db.designs.some((x) => x.id === d.id)) db.designs.push(d);
};

db.migrations ||= [];
const pending = Object.keys(MIGRATIONS).filter((k) => !db.migrations.includes(k));
for (const k of pending) { MIGRATIONS[k](); db.migrations.push(k); }
if (pending.length) write();
