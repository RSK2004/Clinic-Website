// Facilities section: "Why choose us" - Shows 6 key features or facilities of the clinic.
// Uses a 2-column list on mobile and a 3-column grid on larger screens.

import { icon, escapeHtml } from "../lib/icons.js";

export function renderFacilities(config) {
  const items = config.facilities
    .map(
      (item) => `
      <div class="flex gap-4 rounded-2xl border border-transparent bg-white p-6 transition-all duration-300 hover:border-slate-100 hover:shadow-sm reveal">
        <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          ${icon(item.icon, "h-6 w-6")}
        </div>
        <div>
          <h3 class="text-lg font-bold text-slate-900">${escapeHtml(item.title)}</h3>
          <p class="mt-2 text-slate-600 leading-relaxed">${escapeHtml(item.description)}</p>
        </div>
      </div>
    `
    )
    .join("");

  return `
    <section id="facilities" class="scroll-mt-12 bg-slate-50 py-12 md:py-16 reveal">
      <div class="mx-auto max-w-6xl px-4">
        <div class="mb-12 text-center md:mb-16">
          <h2 class="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Why Choose Our Clinic?</h2>
          <p class="mt-4 text-lg text-slate-600">We prioritize your comfort and safety with modern facilities and patient-first care.</p>
        </div>

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${items}
        </div>
      </div>
    </section>
  `;
}
