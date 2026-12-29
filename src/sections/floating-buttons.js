// Floating buttons: visible only on mobile, stuck to the bottom of the viewport.
// Provides instant access to WhatsApp and calling.

import { icon } from "../lib/icons.js";
import { getWhatsappUrl, getTelUrl } from "../lib/links.js";

export function renderFloatingButtons(config) {
  const whatsappUrl = getWhatsappUrl(
    config.contact.whatsapp,
    `Hello ${config.name}, I would like to request an appointment.`
  );

  return `
    <div class="fixed bottom-6 right-6 z-40 flex flex-col gap-4 lg:hidden">
      <!-- Call button -->
      <a
        href="${getTelUrl(config.contact.whatsapp)}"
        class="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        aria-label="Call clinic"
      >
        ${icon("phone", "h-6 w-6")}
      </a>

      <!-- WhatsApp button -->
      <a
        href="${whatsappUrl}"
        target="_blank"
        rel="noopener"
        class="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        aria-label="Book on WhatsApp"
      >
        ${icon("message-circle", "h-8 w-8")}
      </a>
    </div>
  `;
}
