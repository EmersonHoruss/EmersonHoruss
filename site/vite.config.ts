import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served by GitHub Pages from the profile repo: https://emersonhoruss.github.io/EmersonHoruss/
export default defineConfig({
  base: "/EmersonHoruss/",
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
