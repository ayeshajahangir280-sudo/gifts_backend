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
