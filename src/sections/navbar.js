// Navbar: sticky header with clinic name, anchor links, a "Book Appointment"
// button, and a hamburger menu on mobile. The toggle behavior lives in
// setupNavbar() further down so the HTML string stays easy to read.

import { icon } from "../lib/icons.js";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Doctor", href: "#doctor" },
  { label: "Facilities", href: "#facilities" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function renderNavbar(config) {
  const links = LINKS.map(
    (link) =>
      `<a href="${link.href}" class="rounded-md px-3 py-2 text-slate-700 transition-colors hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark">${link.label}</a>`
  ).join("");

  // Mobile menu links: taller touch targets and no hover-only styling.
  const mobileLinks = LINKS.map(
    (link) =>
      `<a href="${link.href}" data-nav-link class="flex min-h-11 items-center rounded-lg px-3 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark">${link.label}</a>`
  ).join("");

  return `
    <header class="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav aria-label="Main navigation" class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <!-- Logo: custom tooth mark + clinic name from the config -->
        <a href="#top" class="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark">
          <img src="/favicon.svg" width="32" height="32" alt="" class="h-8 w-8" />
          <span class="text-lg font-bold text-slate-900">${config.name}</span>
        </a>

        <!-- Desktop links and main CTA -->
        <div class="hidden items-center gap-1 lg:flex">
          ${links}
          <a href="#contact" class="ml-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-5 font-semibold text-slate-900 shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark">
            Book Appointment
          </a>
        </div>

        <!-- Mobile trigger: 44px touch target, icon-only so it needs aria-label -->
        <button
          type="button"
          id="nav-toggle"
          class="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark lg:hidden"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <span data-nav-icon="open">${icon("menu", "h-6 w-6")}</span>
          <span data-nav-icon="close" class="hidden">${icon("x", "h-6 w-6")}</span>
        </button>
      </nav>

      <!-- Mobile menu (hidden until toggled) -->
      <div id="mobile-menu" class="hidden border-t border-slate-200 lg:hidden" data-mobile-menu>
        <nav aria-label="Mobile navigation" class="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
          ${mobileLinks}
          <a href="#contact" data-nav-link class="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-5 font-semibold text-slate-900 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark">
            Book Appointment
          </a>
        </nav>
      </div>
    </header>
  `;
}

// Wires up the hamburger toggle and closes the menu after a link is chosen.
export function setupNavbar() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.querySelector("[data-mobile-menu]");
  if (!toggle || !menu) return;

  const iconOpen = toggle.querySelector('[data-nav-icon="open"]');
  const iconClose = toggle.querySelector('[data-nav-icon="close"]');

  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    iconOpen.classList.toggle("hidden", open);
    iconClose.classList.toggle("hidden", !open);
  };

  toggle.addEventListener("click", () => {
    setOpen(menu.classList.contains("hidden"));
  });

  // Close the menu after tapping a link so the page isn't covered by it.
  menu.querySelectorAll("[data-nav-link]").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  // Close on Escape and return focus to the toggle for keyboard users.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.classList.contains("hidden")) {
      setOpen(false);
      toggle.focus();
    }
  });
}
