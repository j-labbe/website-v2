import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
    site: "https://jacklabbe.com",
    trailingSlash: "never",
    // "file" writes /resume.html instead of /resume/index.html, so Cloudflare Pages serves /resume without a redirect.
    build: { format: "file" },
    integrations: [sitemap()],
    // Hovering a link fetches the next page, so the view transition starts with the page already in cache.
    prefetch: { prefetchAll: true, defaultStrategy: "hover" },
    markdown: {
        shikiConfig: { theme: "vesper" },
    },
    devToolbar: { enabled: false },
    // The dev server is also reached through Tailscale Serve (see tailnet/README.md); Vite rejects unknown host names.
    vite: { server: { allowedHosts: [".ts.net"] } },
});
