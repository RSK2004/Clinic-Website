// Comprehensive acceptance tests for Phase 0, 1, 2, and 3.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(path.join(root, rel), "utf8");
const exists = (rel) => existsSync(path.join(root, rel));
const importFromRoot = (rel) => import(pathToFileURL(path.join(root, rel)).href);

test("Required files exist for all phases up to Phase 3", () => {
  const required = [
    "src/sections/reviews.js",
    "src/sections/location.js",
    "src/sections/footer.js",
  ];
  for (const file of required) {
    assert.ok(exists(file), `missing file: ${file}`);
  }
});

test("Reviews section renders data from config", async () => {
  const { default: config } = await importFromRoot("src/clinic.config.js");
  const { renderReviews } = await importFromRoot("src/sections/reviews.js");
  const html = renderReviews(config);
  
  assert.ok(html.includes("Patient Reviews"));
  for (const r of config.reviews) {
    assert.ok(html.includes(r.name), `Reviews should include author: ${r.name}`);
  }
});

test("Location section renders map and timings", async () => {
  const { default: config } = await importFromRoot("src/clinic.config.js");
  const { renderLocation } = await importFromRoot("src/sections/location.js");
  const html = renderLocation(config);
  
  assert.ok(html.includes("Location & Timings"));
  assert.ok(html.includes("iframe"), "Should include map iframe");
  assert.ok(html.includes(config.contact.address), "Should show clinic address");
  for (const t of config.timings) {
    assert.ok(html.includes(t.days), `Timings should include days: ${t.days}`);
  }
});

test("Footer section renders clinic name and disclaimer", async () => {
  const { default: config } = await importFromRoot("src/clinic.config.js");
  const { renderFooter } = await importFromRoot("src/sections/footer.js");
  const html = renderFooter(config);
  
  assert.ok(html.includes(config.name), "Footer should show clinic name");
  assert.ok(html.includes("Disclaimer"), "Footer should show medical disclaimer");
});
