// Location and timings section: Displays an embedded Google Map, contact details,
// clinic timings table, and a "Get Directions" button.

import { icon, escapeHtml } from "../lib/icons.js";
import { getTelUrl } from "../lib/links.js";

export function renderLocation(config) {
  const { contact, timings } = config;

  const timingRows = timings
    .map(
      (t) => `
      <div class="flex items-center justify-between border-b border-slate-100 py-3 text-sm reveal">
        <span class="font-medium text-slate-700">${escapeHtml(t.days)}</span>
        <span class="font-semibold text-slate-900">${escapeHtml(t.hours)}</span>
      </div>
    `
    )
    .join("");

  return `
    <section id="contact" class="scroll-mt-24 bg-slate-50 pb-0 pt-0 md:pb-30 md:pt-20 py-80 md:py-80">
      <div class="mx-auto max-w-6xl px-4">
        <div class="mb-12 text-center md:mb-16">
          <h2 class="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Location & Timings</h2>
          <p class="mt-4 text-lg text-slate-600">Visit our clinic or get in touch with us.</p>
        </div>

        <div class="grid gap-8 lg:grid-cols-2">
          <!-- Map & Address Card -->
          <div class="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div class="h-80 w-full bg-slate-100">
              <iframe
                src="${escapeHtml(contact.mapEmbedUrl)}"
                width="100%"
                height="100%"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Clinic Map Location"
                class="h-full w-full"
              ></iframe>
            </div>
            <div class="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div class="flex items-start gap-3">
                  <span class="mt-1 text-primary">${icon("map-pin", "h-5 w-5")}</span>
                  <div>
                    <h3 class="font-bold text-slate-900">Address</h3>
                    <p class="mt-1 text-slate-600 leading-relaxed">${escapeHtml(contact.address)}</p>
                  </div>
                </div>

                <div class="mt-6 flex items-center gap-3">
                  <span class="text-primary">${icon("phone", "h-5 w-5")}</span>
                  <div>
                    <h3 class="font-bold text-slate-900">Phone</h3>
                    <a href="${getTelUrl(contact.whatsapp)}" class="mt-1 block text-slate-600 hover:text-primary transition-colors">
                      ${escapeHtml(contact.phoneDisplay)}
                    </a>
                  </div>
                </div>
              </div>

              <div class="mt-8">
                <a
                  href="${escapeHtml(contact.mapLink)}"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 font-bold text-white shadow-sm transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
                >
                  ${icon("external-link", "h-5 w-5")}
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          <!-- Timings & Notice Card -->
          <div class="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div>
              <div class="flex items-center gap-3">
                <span class="text-primary">${icon("clock", "h-6 w-6")}</span>
                <h3 class="text-xl font-bold text-slate-900">Clinic Hours</h3>
              </div>

              <div class="mt-6">
                ${timingRows}
              </div>
            </div>

            <div class="mt-8 rounded-2xl bg-primary/5 p-6 border border-primary/10">
              <h4 class="font-bold text-primary">Planning a visit?</h4>
              <p class="mt-2 text-sm text-slate-600 leading-relaxed">
                We recommend requesting an appointment in advance via our website so we can keep your waiting time to a minimum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
