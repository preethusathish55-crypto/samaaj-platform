import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";

export default defineConfig({
  plugins: [
    TanStackRouterVite({
      target: "react",
      autoCodeSplitting: true,
    }),
    tailwindcss(),
    react(),
    tsconfigPaths(),
  ],
  server: {
    host: "0.0.0.0",
    port: 8082,
  },
  preview: {
    host: "0.0.0.0",
    port: 8082,
  },
});
