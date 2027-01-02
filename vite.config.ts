// Plain Vite + TanStack Start config (no third-party wrapper).
// Plugins: tanstackStart (SSR, server entry src/server.ts), React, Tailwind,
// tsconfig paths (@ alias), nitro (Vercel preset on Vercel, Cloudflare module
// elsewhere — same targets as before).
import { existsSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Site media pointers (*.asset.json) reference a CDN path only the original
// host served. Rewrite each active pointer to the matching static file in
// public/media/ (or prepend MEDIA_ORIGIN when explicitly set) so the same
// images load on Vercel / any host.
const MEDIA_ORIGIN = (process.env["MEDIA_ORIGIN"] || "").replace(/\/+$/, "");
const publicMediaDir = join(process.cwd(), "public", "media");

export function resolveExternalMediaUrl(
  data: { url?: string; original_filename?: string },
  id: string,
  opts: { keepCdnUrl?: boolean; mediaOrigin?: string; hasLocalMedia?: (name: string) => boolean } = {},
): string | undefined {
  if (opts.keepCdnUrl) return data.url;
  const cleanId = id.split("?")[0] ?? "";
  if (!cleanId.endsWith(".asset.json") || cleanId.includes("/legacy/") || cleanId.includes("\\legacy\\")) {
    return data.url;
  }
  const origin = (opts.mediaOrigin ?? MEDIA_ORIGIN).replace(/\/+$/, "");
  if (origin && typeof data.url === "string" && data.url.startsWith("/")) {
    return origin + data.url;
  }
  const filename = data.original_filename;
  const hasLocal = opts.hasLocalMedia ?? ((name: string) => existsSync(join(publicMediaDir, name)));
  if (typeof filename === "string" && filename && hasLocal(filename)) {
    return `/media/${filename}`;
  }
  return data.url;
}

function externalMediaUrls(): Plugin {
  return {
    name: "qmep:absolute-media-urls",
    enforce: "pre",
    transform(code, id) {
      if (!(id.split("?")[0] ?? "").endsWith(".asset.json")) return null;
      const data = JSON.parse(code) as { url?: string; original_filename?: string };
      const nextUrl = resolveExternalMediaUrl(data, id);
      if (!nextUrl || nextUrl === data.url) return null;
      data.url = nextUrl;
      return { code: JSON.stringify(data), map: null };
    },
  };
}

export default defineConfig({
  plugins: [
    externalMediaUrls(),
    tanstackStart({
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      server: { entry: "server" },
    }),
    viteReact(),
    tailwindcss(),
    tsConfigPaths(),
    nitro({
      preset: process.env["VERCEL"] ? "vercel" : "cloudflare-module",
      cloudflare: { nodeCompat: true },
    }),
  ],
  server: {
    allowedHosts: true,
    hmr: false,
  },
  preview: {
    allowedHosts: true,
  },
});
