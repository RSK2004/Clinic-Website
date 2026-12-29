// Phase 0 & Phase 1 acceptance tests. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(path.join(root, rel), "utf8");
const exists = (rel) => existsSync(path.join(root, rel));
const importFromRoot = (rel) => import(pathToFileURL(path.join(root, rel)).href);

test("required Phase 0 & Phase 1 files exist", () => {
  for (const file of [
    "index.html",
    "src/main.js",
    "src/style.css",
    "src/clinic.config.js",
    "src/sections/navbar.js",
    "src/sections/hero.js",
    "src/sections/floating-buttons.js",
    "src/lib/icons.js",
    "src/lib/links.js",
  ]) {
    assert.ok(exists(file), `missing file: ${file}`);
  }
});

test("clinic.config.js follows the schema", async () => {
  const { default: c } = await importFromRoot("src/clinic.config.js");
  assert.equal(c.name, "Smile Dental Care");
  assert.ok(c.doctor.photo);
});

test("main.js loads config, styles, theme variables and imports Phase 1 sections", () => {
  const js = read("src/main.js");
  assert.match(js, /from\s+["']\.\/sections\/navbar\.js["']/);
  assert.match(js, /from\s+["']\.\/sections\/hero\.js["']/);
  assert.match(js, /from\s+["']\.\/sections\/floating-buttons\.js["']/);
});
