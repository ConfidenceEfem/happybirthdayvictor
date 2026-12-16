import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" lets the built site work from any folder or host (Netlify, Vercel, GitHub Pages...)
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
