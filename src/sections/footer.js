// Footer section: Clinic name, quick links, contact info, medical disclaimer,
// and privacy/copyright statement.

import { escapeHtml } from "../lib/icons.js";
import { getTelUrl } from "../lib/links.js";

export function renderFooter(config) {
  const { name, contact } = config;
  const year = new Date().getFullYear();

  return `
    <footer class="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div class="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <!-- Col 1: Brand -->
          <div>
            <a href="#top" class="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <img src="/favicon.svg" width="32" height="32" alt="" class="h-8 w-8" />
              <span class="text-lg font-bold text-white">${escapeHtml(name)}</span>
            </a>
            <p class="mt-4 text-sm text-slate-400 leading-relaxed">
              ${escapeHtml(config.shortDescription)}
            </p>
          </div>

          <!-- Col 2: Quick Links -->
          <div>
            <h3 class="font-bold text-white uppercase tracking-wider text-sm">Quick Links</h3>
            <ul class="mt-4 space-y-3 text-sm">
              <li><a href="#services" class="hover:text-white transition-colors">Services</a></li>
              <li><a href="#doctor" class="hover:text-white transition-colors">Doctor</a></li>
              <li><a href="#facilities" class="hover:text-white transition-colors">Facilities</a></li>
              <li><a href="#reviews" class="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#contact" class="hover:text-white transition-colors">Contact & Timings</a></li>
            </ul>
          </div>

          <!-- Col 3: Contact Info -->
          <div>
            <h3 class="font-bold text-white uppercase tracking-wider text-sm">Contact Us</h3>
            <div class="mt-4 space-y-3 text-sm text-slate-400">
              <p>${escapeHtml(contact.address)}</p>
              <p>
                <a href="${getTelUrl(contact.whatsapp)}" class="hover:text-white transition-colors">
                  ${escapeHtml(contact.phoneDisplay)}
                </a>
              </p>
              <p>
                <a href="mailto:${escapeHtml(contact.email)}" class="hover:text-white transition-colors">
                  ${escapeHtml(contact.email)}
                </a>
              </p>
            </div>
          </div>

          <!-- Col 4: Disclaimer -->
          <div>
            <h3 class="font-bold text-white uppercase tracking-wider text-sm">Disclaimer</h3>
            <p class="mt-4 text-xs text-slate-400 leading-relaxed">
              The information on this website is for general awareness and is not a substitute for professional medical advice.
            </p>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="mt-16 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          <p>&copy; ${year} ${escapeHtml(name)}. All rights reserved. Built for local healthcare clinics.</p>
        </div>
      </div>
    </footer>
  `;
}
