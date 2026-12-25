import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  server: { port: 8080 },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    dedupe: ["react", "react-dom"],
  },
  css: { transformer: "lightningcss" },
  plugins: [
    tailwindcss(),
    // src/server.ts wraps the default server entry with an error page
    tanstackStart({ server: { entry: "server" } }),
    // detects Vercel by itself; anywhere else it builds a plain Node server
    nitro(),
    react(),
  ],
});
