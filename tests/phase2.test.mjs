// Comprehensive acceptance tests for Phase 0, 1, and 2.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(path.join(root, rel), "utf8");
const exists = (rel) => existsSync(path.join(root, rel));
const importFromRoot = (rel) => import(pathToFileURL(path.join(root, rel)).href);

test("Required files exist for Phase 0, 1, and 2", () => {
  const required = [
    "index.html",
    "src/main.js",
    "src/style.css",
    "src/clinic.config.js",
    "src/sections/navbar.js",
    "src/sections/hero.js",
    "src/sections/services.js",
    "src/sections/about.js",
    "src/sections/facilities.js",
    "src/sections/floating-buttons.js",
    "src/lib/icons.js",
    "src/lib/links.js",
  ];
  for (const file of required) {
    assert.ok(exists(file), `missing file: ${file}`);
  }
});

test("main.js imports all sections including Phase 2", () => {
  const js = read("src/main.js");
  const imports = [
    "navbar.js",
    "hero.js",
    "services.js",
    "about.js",
    "facilities.js",
    "floating-buttons.js"
  ];
  for (const file of imports) {
    assert.ok(js.includes(file), `main.js should import ${file}`);
  }
});

test("Services section renders all 6 services from config", async () => {
  const { default: config } = await importFromRoot("src/clinic.config.js");
  const { renderServices } = await importFromRoot("src/sections/services.js");
  const html = renderServices(config);
  
  assert.ok(html.includes("Our Dental Services"));
  for (const s of config.services) {
    // Escape single quote as &#039; and ampersand as &amp;
    const escapedTitle = s.title
      .replaceAll("&", "&amp;")
      .replaceAll("'", "&#039;");
    assert.ok(
      html.includes(s.title) || html.includes(escapedTitle),
      `Services should include ${s.title}`
    );
  }
  assert.equal(config.services.length, 6, "Should have exactly 6 services in config");
});

test("Doctor section renders doctor info and stats", async () => {
  const { default: config } = await importFromRoot("src/clinic.config.js");
  const { renderDoctor } = await importFromRoot("src/sections/about.js");
  const html = renderDoctor(config);
  
  assert.ok(html.includes(config.doctor.name));
  assert.ok(html.includes(config.doctor.qualification));
  assert.ok(html.includes(config.doctor.photo));
  for (const stat of config.stats) {
    assert.ok(html.includes(stat.label), `Doctor section should include stat: ${stat.label}`);
    assert.ok(html.includes(stat.value), `Doctor section should include value: ${stat.value}`);
  }
});

test("Facilities section renders all 6 items from config", async () => {
  const { default: config } = await importFromRoot("src/clinic.config.js");
  const { renderFacilities } = await importFromRoot("src/sections/facilities.js");
  const html = renderFacilities(config);
  
  assert.ok(html.includes("Why Choose Our Clinic?"));
  for (const f of config.facilities) {
    assert.ok(html.includes(f.title), `Facilities should include ${f.title}`);
    assert.ok(html.includes(f.description), `Facilities should include description for ${f.title}`);
  }
});
