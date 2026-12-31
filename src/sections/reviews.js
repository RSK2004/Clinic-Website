// Reviews section: Displays 3 to 4 patient testimonials with star ratings,
// author name, and a note regarding Google reviews.

import { icon, escapeHtml } from "../lib/icons.js";

export function renderReviews(config) {
  const reviewCards = config.reviews
    .map((review) => {
      const stars = Array.from({ length: 5 }, (_, i) => {
        const filled = i < review.rating;
        return `<span class="${filled ? "text-amber-500" : "text-slate-200"}">${icon("star", "h-5 w-5 fill-current")}</span>`;
      }).join("");

      return `
        <div class="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-md reveal">
          <div>
            <div class="mb-4 flex items-center gap-1">
              ${stars}
            </div>
            <p class="text-slate-600 leading-relaxed italic">"${escapeHtml(review.text)}"</p>
          </div>
          <div class="mt-6 border-t border-slate-500 pt-4">
            <p class="font-bold text-slate-900">${escapeHtml(review.name)}</p>
          </div>
        </div>
      `;
    })
    .join("");

  return `
    <section id="reviews" class="scroll-mt-20 bg-white py-16 md:py-20 reveal">
      <div class="mx-auto max-w-6xl px-4">
        <div class="mb-12 text-center md:mb-16">
          <h2 class="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Patient Reviews</h2>
          <p class="mt-4 text-lg text-slate-600">What our patients say about their visits with us.</p>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          ${reviewCards}
        </div>

        <div class="mt-12 text-center">
          <p class="text-sm font-medium text-slate-500">
            Reviews from Google. Real reviews added with permission.
          </p>
        </div>
      </div>
    </section>
  `;
}
