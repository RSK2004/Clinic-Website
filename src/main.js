// Entry point: load styles, read the clinic config, apply the theme,
// then render the page into #app.

import "./style.css";
import config from "./clinic.config.js";
import { renderHello } from "./sections/hello.js";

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

// Phase 0 only mounts a "Hello" section to prove the config reaches the page.
const app = document.getElementById("app");
app.innerHTML = renderHello(config);
