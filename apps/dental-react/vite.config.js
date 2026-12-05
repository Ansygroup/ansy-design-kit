import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/ansy-design-kit/react/dental/",
  plugins: [react(), tailwindcss()],
  build: { outDir: "../../react/dental", emptyOutDir: true, assetsInlineLimit: 2048 },
});
