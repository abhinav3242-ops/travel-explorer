import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  /* Relative asset URLs: the same build works at a domain root (Vercel,
     Netlify) and under a subpath (GitHub Pages project sites). Hash routing
     never changes the document path, so relative URLs stay valid. */
  base: "./",
});
