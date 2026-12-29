import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Tailwind v4 runs as a Vite plugin; no tailwind.config.js or PostCSS file is needed.
export default defineConfig({
  plugins: [tailwindcss()],
});
