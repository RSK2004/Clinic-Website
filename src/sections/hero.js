// Hero section: the first thing a user sees. Headline, tagline, main CTA buttons,
// a hero image, and a few small trust points (stats/features).

import { icon, escapeHtml } from "../lib/icons.js";
import { getTelUrl } from "../lib/links.js";

export function renderHero(config) {
  const trustPoints = [
    { label: "Sterilized instruments", icon: "shield-check" },
    { label: "Family friendly", icon: "heart-handshake" },
    { label: "Modern clinic", icon: "sparkles" },
  ];

  const points = trustPoints
    .map(
      (p) => `
      <div class="flex items-center gap-2 text-sm text-slate-600">
        <span class="text-primary">${icon(p.icon, "h-5 w-5")}</span>
        <span>${p.label}</span>
      </div>
    `
    )
    .join("");

  return `
    <section id="hero" class="relative overflow-hidden bg-white py-12 md:py-20">
      <div class="mx-auto max-w-6xl px-4">
        <div class="grid items-center gap-12 lg:grid-cols-2">
          <!-- Text column -->
          <div class="relative z-10 -translate-y-10 text-center lg:text-left">
            <h1 class="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
              ${escapeHtml(config.name)}
            </h1>
            <p class="mt-4 text-xl font-medium text-primary">
              ${escapeHtml(config.tagline)}
            </p>
            <p class="mt-6 text-lg leading-relaxed text-slate-600">
              ${escapeHtml(config.shortDescription)}
            </p>

            <div class="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <a href="#book" class="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-accent px-8 py-3 text-lg font-bold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark sm:w-auto">
                Book Appointment
              </a>
              <a href="${getTelUrl(config.contact.whatsapp)}" class="inline-flex min-h-12 w-full items-center justify-center rounded-2xl border-2 border-slate-200 bg-white px-8 py-3 text-lg font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark sm:w-auto">
                Call Clinic
              </a>
            </div>

            <div class="mt-10 flex flex-wrap justify-center gap-6 lg:justify-start">
              ${points}
            </div>
          </div>

          <!-- Image column -->
          <div class="relative">
            <!-- Decorative blobs -->
            <div class="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
            <div class="absolute -bottom-20 -left-20 -z-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl"></div>
            
            <div class="aspect-4/5 overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-400">
              <img
                src="${config.heroImage}"
                alt="Smiling dentist"
                width="800"
                height="600"
                class="h-full w-full object-contain bg-slate-50"
                priority="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
