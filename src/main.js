// Entry point: load styles, read the clinic config, apply the theme,
// then render the page into #app.

import "./style.css";
import config from "./clinic.config.js";

// Sections for Phase 1
import { renderNavbar, setupNavbar } from "./sections/navbar.js";
import { renderHero } from "./sections/hero.js";
import { renderFloatingButtons } from "./sections/floating-buttons.js";

// Copy the config colors into CSS variables. Tailwind's primary / primary-dark /
// accent utilities read these variables, so editing the config changes the
// colors of the whole site.
function applyTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty("--clinic-primary", theme.primary);
  root.style.setProperty("--clinic-primary-dark", theme.primaryDark);
  root.style.setProperty("--clinic-accent", theme.accent);
}

applyTheme(config.theme);

// The full SEO module arrives in Phase 5; the title is set here so the tab
// already shows the clinic name.
document.title = config.seo.title;

// Render Phase 1 sections
const app = document.getElementById("app");

function render() {
  app.innerHTML = `
    ${renderNavbar(config)}
    <main id="top">
      ${renderHero(config)}
      <!-- Phase 2 sections will go here -->
      <section class="py-24 text-center text-slate-400">
        <p>Other sections coming in later phases...</p>
      </section>
    </main>
    ${renderFloatingButtons(config)}
    <!-- Footer will be added in Phase 3 -->
  `;

  // Initialize interactive behaviors
  setupNavbar();
}

render();

