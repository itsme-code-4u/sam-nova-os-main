import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

/**
 * Vite SPA config — standard client-only build for static deployment.
 * Entry: index.html → src/main.tsx
 * Output: dist/spa/
 */
export default defineConfig({
  plugins: [tailwindcss(), react(), tsconfigPaths()],
  resolve: {
    alias: { "@": resolve(__dirname, "src") },
  },
  build: {
    outDir: "dist/spa",
    emptyOutDir: true,
  },
});
