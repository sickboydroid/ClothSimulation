import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 5173,
    open: true,
  },

  base: "/ClothSimulation/",
  build: {
    target: "esnext",
    outDir: "dist",

    rootDir: ".",
    sourcemap: false,
    emptyOutDir: true,
  },
});
