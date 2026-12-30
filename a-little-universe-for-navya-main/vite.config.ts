import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const PHOTO_DIR = resolve(import.meta.dirname, "src/assets/photos");

/**
 * Powers the "Add photo" buttons you see while running `npm run dev`.
 * It saves the chosen picture into src/assets/photos. It only exists on your
 * own computer: the website Navya opens has no upload buttons at all.
 */
function photoDrop(): Plugin {
  return {
    name: "photo-drop",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__photo", (req, res) => {
        const slot = new URL(req.url ?? "", "http://x").searchParams.get("slot") ?? "";
        const origin = req.headers.origin;
        const sameSite = !!origin && new URL(origin).host === req.headers.host;
        if (req.method !== "POST" || !sameSite || !/^[a-z0-9-]{1,40}$/.test(slot)) {
          res.statusCode = 400;
          res.end();
          return;
        }
        const chunks: Buffer[] = [];
        req.on("data", (c: Buffer) => chunks.push(c));
        req.on("end", () => {
          mkdirSync(PHOTO_DIR, { recursive: true });
          for (const f of readdirSync(PHOTO_DIR)) {
            if (f.replace(/\.[^.]+$/, "") === slot && f !== `${slot}.jpg`) rmSync(resolve(PHOTO_DIR, f));
          }
          writeFileSync(resolve(PHOTO_DIR, `${slot}.jpg`), Buffer.concat(chunks));
          res.statusCode = 204;
          res.end();
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), photoDrop(), ...(mode === "single" ? [viteSingleFile()] : [])],
  build: { outDir: mode === "single" ? "dist-single" : "dist" },
}));
