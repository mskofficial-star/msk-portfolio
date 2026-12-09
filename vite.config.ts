import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serves project sites from /<repo>/, so the production build
// needs that base path. Local dev (npm run dev) still runs at "/".
const base = process.env.GITHUB_PAGES === "true" ? "/msk-portfolio/" : "/";

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2022",
    cssCodeSplit: true,
  },
});
