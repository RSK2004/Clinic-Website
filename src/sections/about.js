// Doctor section: Highlights the primary dentist's profile and clinic stats.
// Uses a split layout with the doctor's photo on one side and their bio/stats on the other.

import { escapeHtml } from "../lib/icons.js";

export function renderDoctor(config) {
  const { doctor, stats } = config;

  const statItems = stats
    .map(
      (s) => `
      <div class="flex w-[calc(50%-1rem)] flex-col items-center border-t-2 border-primary/20 pt-3 sm:w-[calc(33.33%-1.5rem)]">
        <span class="text-2xl font-bold text-primary md:text-3xl">${escapeHtml(s.value)}</span>
        <span class="text-sm font-medium text-slate-500 uppercase tracking-wider">${escapeHtml(s.label)}</span>
      </div>
    `
    )
    .join("");

  return `
    <section id="doctor" class="scroll-mt-[30px] bg-white py-10 md:py-14 reveal">
      <div class="mx-auto max-w-6xl px-4">
        <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <!-- Photo Column -->
          <div class="order-2 lg:order-1">
            <div class="relative">
              <div class="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-3xl bg-slate-400"></div>
              <div class="overflow-hidden rounded-3xl shadow-lg ring-1 ring-slate-400">
                <img
                  src="${doctor.photo}"
                  alt="${escapeHtml(doctor.name)}"
                  width="600"
                  height="800"
                  class="h-full w-full object-contain aspect-[3/4] bg-slate-100"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <!-- Content Column -->
          <div class="order-1 text-center lg:order-2">
            <h2 class="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Meet Your Dentist</h2>
            <div class="mt-6">
              <h3 class="text-2xl font-bold text-primary">${escapeHtml(doctor.name)}</h3>
              <p class="text-lg font-medium text-slate-700">${escapeHtml(doctor.qualification)}</p>
              <p class="mt-1 text-slate-500 italic">${escapeHtml(doctor.experience)}</p>
            </div>
            
            <p class="mt-6 text-lg leading-relaxed text-slate-600">
              ${escapeHtml(doctor.bio)}
            </p>

            <div class="mt-10 flex flex-wrap justify-center gap-8">
              ${statItems}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
