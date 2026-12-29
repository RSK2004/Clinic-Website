// Phase 0 acceptance tests. Run with: npm test
// They check the setup against the brief: approved stack, config schema,
// theme wiring, clean HTML shell and placeholder assets.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(path.join(root, rel), "utf8");
const exists = (rel) => existsSync(path.join(root, rel));
const importFromRoot = (rel) => import(pathToFileURL(path.join(root, rel)).href);

test("package.json defines the approved stack and scripts", () => {
  assert.ok(exists("package.json"), "package.json should exist");
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.type, "module");
  for (const script of ["dev", "build", "preview", "test"]) {
    assert.ok(pkg.scripts?.[script], `missing npm script: ${script}`);
  }
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const name of ["vite", "tailwindcss", "@tailwindcss/vite", "lucide"]) {
    assert.ok(deps[name], `missing dependency: ${name}`);
  }
  for (const banned of ["react", "react-dom", "jquery", "typescript"]) {
    assert.ok(!deps[banned], `dependency not allowed by the brief: ${banned}`);
  }
});

test("required Phase 0 files exist", () => {
  for (const file of [
    "index.html",
    "vite.config.js",
    ".gitignore",
    "public/favicon.svg",
    "src/main.js",
    "src/style.css",
    "src/clinic.config.js",
    "src/sections/hello.js",
    "src/lib/.gitkeep",
  ]) {
    assert.ok(exists(file), `missing file: ${file}`);
  }
});

test("clinic.config.js follows the schema with compliant placeholders", async () => {
  const { default: c } = await importFromRoot("src/clinic.config.js");
  assert.ok(c, "config must have a default export");

  for (const key of ["name", "tagline", "shortDescription"]) {
    assert.equal(typeof c[key], "string", `${key} should be a string`);
    assert.ok(c[key].trim().length > 0, `${key} should not be empty`);
  }
  assert.equal(c.name, "Smile Dental Care");

  for (const key of ["name", "qualification", "experience", "bio", "photo"]) {
    assert.ok(c.doctor?.[key], `doctor.${key} missing`);
  }
  assert.equal(c.doctor.photo, "/images/doctor.webp");

  assert.match(c.contact.whatsapp, /^\d{10,15}$/, "whatsapp must be digits only with country code");
  assert.ok(c.contact.whatsapp.startsWith("91"), "demo number should use +91");
  for (const key of ["phoneDisplay", "email", "address", "mapEmbedUrl", "mapLink"]) {
    assert.ok(c.contact?.[key], `contact.${key} missing`);
  }
  assert.match(c.contact.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.match(c.contact.mapEmbedUrl, /^https:\/\/www\.google\.com\/maps.*output=embed/);
  assert.match(c.contact.mapLink, /^https:\/\/www\.google\.com\/maps/);

  assert.ok(Array.isArray(c.timings) && c.timings.length >= 1, "timings should be a non-empty array");
  for (const row of c.timings) {
    assert.ok(row.days && row.hours, "each timing row needs days and hours");
  }
  assert.ok(c.closedDays.includes("Sunday"), "closedDays should include Sunday in the demo");
  assert.equal(c.slotMinutes, 30);
  assert.equal(c.openTime, "10:00");
  assert.equal(c.closeTime, "20:00");

  assert.equal(c.services.length, 6, "exactly 6 services");
  for (const s of c.services) {
    assert.ok(s.title && s.description && s.icon, "service needs title, description and icon");
  }
  assert.equal(c.facilities.length, 6, "exactly 6 facilities");
  for (const f of c.facilities) {
    assert.ok(f.title && f.description && f.icon, "facility needs title, description and icon");
  }

  assert.ok(Array.isArray(c.stats) && c.stats.length >= 1, "stats should be a non-empty array");
  for (const stat of c.stats) {
    assert.match(stat.value, /X/i, `stat "${stat.label}" must be a clearly marked placeholder`);
    assert.ok(stat.label, "stat needs a label");
  }

  assert.ok(c.reviews.length >= 3 && c.reviews.length <= 4, "3 to 4 reviews");
  for (const r of c.reviews) {
    assert.ok(r.name && r.text, "review needs name and text");
    assert.ok(r.rating >= 1 && r.rating <= 5, "review rating must be 1 to 5");
    assert.ok(r.text.startsWith("[Placeholder]"), "reviews must be clearly marked placeholders");
  }

  assert.deepEqual(c.consultReasons, [
    "General checkup",
    "Tooth pain",
    "Cleaning",
    "Root canal",
    "Braces / aligners",
    "Other",
  ]);

  for (const key of ["primary", "primaryDark", "accent"]) {
    assert.match(c.theme?.[key] ?? "", /^#[0-9A-Fa-f]{6}$/, `theme.${key} must be a 6-digit hex color`);
  }

  for (const key of ["title", "description", "city", "area"]) {
    assert.ok(c.seo?.[key], `seo.${key} missing`);
  }
  assert.equal(c.seo.noindex, true, "demo build must set seo.noindex = true");

  // India medical advertising rules: informational tone only.
  const text = JSON.stringify(c).toLowerCase();
  assert.doesNotMatch(text, /\b(best|painless|guaranteed)\b|100%\s*success/);
});
test("style.css maps runtime theme variables into Tailwind", async () => {
  const css = read("src/style.css");
  assert.match(css, /@import\s+["']tailwindcss["']\s*;/);
  assert.match(css, /@theme\s+inline\s*{/);
  for (const token of ["--color-primary", "--color-primary-dark", "--color-accent", "--font-sans"]) {
    assert.ok(css.includes(token), `missing theme token ${token}`);
  }
  assert.match(css, /--color-primary:\s*var\(--clinic-primary\)/);
  assert.match(css, /--color-primary-dark:\s*var\(--clinic-primary-dark\)/);
  assert.match(css, /--color-accent:\s*var\(--clinic-accent\)/);
  assert.match(css, /Inter/);

  // The CSS fallbacks should match the config so the site still looks right before JS runs.
  const { default: config } = await importFromRoot("src/clinic.config.js");
  const lower = css.toLowerCase();
  for (const hex of Object.values(config.theme)) {
    assert.ok(lower.includes(hex.toLowerCase()), `style.css defaults should include ${hex} from config`);
  }
});

test("main.js loads config, styles, theme variables and the hello section", () => {
  const js = read("src/main.js");
  assert.match(js, /import\s+["']\.\/style\.css["']\s*;/);
  assert.match(js, /import\s+config\s+from\s+["']\.\/clinic\.config\.js["']\s*;/);
  assert.match(js, /from\s+["']\.\/sections\/hello\.js["']/);
  for (const token of ["--clinic-primary", "--clinic-primary-dark", "--clinic-accent"]) {
    assert.ok(js.includes(token), `main.js should set ${token}`);
  }
  assert.ok(js.includes("setProperty"));
  assert.ok(js.includes("config.seo.title"));
  assert.ok(js.includes('getElementById("app")'));
});

test("hello section renders clinic data and uses theme utilities", async () => {
  const { default: config } = await importFromRoot("src/clinic.config.js");
  const { renderHello } = await importFromRoot("src/sections/hello.js");
  const html = renderHello(config);
  assert.equal(typeof html, "string");
  assert.ok(html.includes("<h1"), "hello section needs a heading");
  assert.equal((html.match(/<h1/g) || []).length, 1, "exactly one h1");
  assert.ok(html.includes(config.name));
  assert.ok(html.includes(config.tagline));
  assert.ok(html.includes(config.doctor.name));
  assert.ok(html.includes(config.contact.address));
  for (const cls of ["bg-primary", "bg-primary-dark", "bg-accent"]) {
    assert.ok(html.includes(cls), `hello section should show ${cls}`);
  }
});

test("index.html is a clean shell with Inter and display=swap", () => {
  const html = read("index.html");
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<meta charset="UTF-8"\s*\/?>/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.ok(html.includes('id="app"'));
  assert.match(html, /<script type="module" src="\/src\/main\.js"><\/script>/);
  assert.ok(html.includes('rel="icon"'));
  assert.ok(html.includes("/favicon.svg"));
  assert.ok(html.includes("fonts.googleapis.com"));
  assert.ok(html.includes("family=Inter"));
  assert.ok(html.includes("display=swap"));
  assert.ok(html.includes('rel="preconnect"'));
  assert.ok(!html.includes("Smile Dental Care"), "clinic name must come from config, not HTML");
  assert.ok(!/<section/i.test(html), "sections are rendered by JS, not hardcoded");
});

test("vite.config.js uses the official Tailwind v4 plugin", () => {
  const js = read("vite.config.js");
  assert.ok(js.includes("@tailwindcss/vite"), "should import @tailwindcss/vite");
  assert.ok(js.includes("tailwindcss()"), "should register the tailwindcss plugin");
  assert.ok(js.includes("defineConfig"));
});

test("public assets: favicon.svg and WebP placeholders", () => {
  const svg = read("public/favicon.svg");
  assert.match(svg, /<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.ok(svg.includes("viewBox"));

  for (const file of ["hero.webp", "doctor.webp", "clinic-1.webp", "clinic-2.webp", "clinic-3.webp", "clinic-4.webp"]) {
    const p = path.join(root, "public", "images", file);
    assert.ok(existsSync(p), `missing public/images/${file}`);
    const buf = readFileSync(p);
    assert.equal(buf.toString("ascii", 0, 4), "RIFF", `${file} must be a RIFF file`);
    assert.equal(buf.toString("ascii", 8, 12), "WEBP", `${file} must be a WebP file`);
    assert.equal(buf.toString("ascii", 12, 16), "VP8L", `${file} should use the VP8L chunk`);
    assert.equal(buf[20], 0x2f, `${file} needs the VP8L signature byte 0x2F`);
  }
});

test(".gitignore excludes dependencies and build output", () => {
  const lines = read(".gitignore").split(/\r?\n/);
  for (const entry of ["node_modules/", "dist/"]) {
    assert.ok(lines.includes(entry), `.gitignore should list ${entry}`);
  }
});
