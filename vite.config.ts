import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Plain static Vite + React build. Output goes to ./dist and every route is
// pre-rendered to its own HTML file by scripts/prerender.mjs.
export default defineConfig({
  plugins: [react()],
  build: { outDir: "dist", emptyOutDir: true },
});
