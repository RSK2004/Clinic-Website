// Entry point: load styles, read the clinic config, apply the theme,
// then render the page into #app.

import "./style.css";
import config from "./clinic.config.js";

// Sections for Phase 1
import { renderNavbar, setupNavbar } from "./sections/navbar.js";
import { renderHero } from "./sections/hero.js";
import { renderFloatingButtons } from "./sections/floating-buttons.js";

// Sections for Phase 2
import { renderServices } from "./sections/services.js";
import { renderDoctor } from "./sections/about.js";
import { renderFacilities } from "./sections/facilities.js";

// Sections for Phase 3
import { renderReviews } from "./sections/reviews.js";
import { renderLocation } from "./sections/location.js";
import { renderFooter } from "./sections/footer.js";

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

// Render sections
const app = document.getElementById("app");

function render() {
  app.innerHTML = `
    ${renderNavbar(config)}
    <main id="top">
      ${renderHero(config)}
      ${renderServices(config)}
      ${renderDoctor(config)}
      ${renderFacilities(config)}
      ${renderReviews(config)}
      ${renderLocation(config)}
      
      <!-- Phase 4 sections (Booking Form) will go here -->
      <section class="py-12 text-center text-slate-400 bg-white border-t border-slate-100">
        <p>Booking section coming in the next phase...</p>
      </section>
    </main>
    ${renderFloatingButtons(config)}
    ${renderFooter(config)}
  `;

  // Initialize interactive behaviors
  setupNavbar();
}

render();



