// Phase 0 "Hello" section: proves that clinic.config.js reaches the page
// and that the theme colors from the config are applied.
// This file is replaced by the real sections in the next phases.

// Tiny helper so clinic text is escaped before it goes into the HTML string.
// (The real sections in later phases will follow the same idea.)
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function renderHello(config) {
  return `
    <main class="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <p class="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary-dark">
        Phase 0 — config loaded
      </p>

      <h1 class="text-3xl font-bold text-slate-900 md:text-4xl">
        ${escapeHtml(config.name)}
      </h1>
      <p class="mt-3 max-w-2xl text-lg text-slate-600">
        ${escapeHtml(config.tagline)}
      </p>
      <p class="mt-2 max-w-2xl text-slate-600">
        ${escapeHtml(config.shortDescription)}
      </p>

      <div class="mt-8 rounded-2xl bg-slate-50 p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">From clinic.config.js</h2>
        <ul class="mt-4 space-y-2 text-slate-700">
          <li><strong class="font-semibold text-slate-900">Doctor:</strong> ${escapeHtml(config.doctor.name)}</li>
          <li><strong class="font-semibold text-slate-900">Address:</strong> ${escapeHtml(config.contact.address)}</li>
          <li><strong class="font-semibold text-slate-900">Phone:</strong> ${escapeHtml(config.contact.phoneDisplay)}</li>
          <li><strong class="font-semibold text-slate-900">Services:</strong> ${config.services.length} loaded</li>
          <li><strong class="font-semibold text-slate-900">Facilities:</strong> ${config.facilities.length} loaded</li>
        </ul>
      </div>

      <!-- Theme color swatches: these use Tailwind utilities that read the CSS
           variables set from config.theme in main.js.
           Contrast note: white text passes AA on primary-dark, while slate-900
           passes AA on the lighter primary and accent colors. -->
      <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div class="rounded-2xl bg-primary p-5 text-slate-900 shadow-sm">
          <p class="font-semibold">bg-primary</p>
          <p class="text-sm text-slate-900/80">${escapeHtml(config.theme.primary)}</p>
        </div>
        <div class="rounded-2xl bg-primary-dark p-5 text-white shadow-sm">
          <p class="font-semibold">bg-primary-dark</p>
          <p class="text-sm text-white">${escapeHtml(config.theme.primaryDark)}</p>
        </div>
        <div class="rounded-2xl bg-accent p-5 text-slate-900 shadow-sm">
          <p class="font-semibold">bg-accent</p>
          <p class="text-sm text-slate-900/80">${escapeHtml(config.theme.accent)}</p>
        </div>
      </div>
    </main>
  `;
}
