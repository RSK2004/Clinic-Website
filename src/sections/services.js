// Services section: Displays the 6 main dental services in a grid of cards.
// Each card has an icon, title, and description from the config.

import { icon, escapeHtml } from "../lib/icons.js";

export function renderServices(config) {
  const cards = config.services
    .map(
      (service) => `
      <div class="group relative flex flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md reveal">
        <div class="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
          ${icon(service.icon, "h-6 w-6")}
        </div>
        <h3 class="mb-3 text-xl font-bold text-slate-900">${escapeHtml(service.title)}</h3>
        <p class="text-slate-600 leading-relaxed">${escapeHtml(service.description)}</p>
      </div>
    `
    )
    .join("");

  return `
    <section id="services" class="scroll-mt-20 bg-slate-50 py-16 md:scroll-mt-24 md:py-24">
      <div class="mx-auto max-w-6xl px-4">
        <div class="mb-12 text-center md:mb-16">
          <h2 class="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Our Dental Services</h2>
          <p class="mt-4 text-lg text-slate-600">Comprehensive oral healthcare for you and your family.</p>
        </div>
        
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${cards}
        </div>
      </div>
    </section>
  `;
}
