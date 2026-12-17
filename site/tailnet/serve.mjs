// Serves a built copy of the site on this Mac only (127.0.0.1), for Tailscale Serve to publish to the tailnet.
// No dependencies. URLs work as on Cloudflare Pages: /blog/post serves blog/post.html, and /blog/ redirects to /blog.
// Usage: node serve.mjs <siteDir> [port]
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "dist");
const port = Number(process.argv[3] ?? 4330);

const TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".avif": "image/avif",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
};

/** The file inside root for a URL path, or undefined. Never resolves outside root. */
async function resolveFile(urlPath) {
    const decoded = decodeURIComponent(urlPath);
    const base = path.resolve(root, "." + decoded);
    if (base !== root && !base.startsWith(root + path.sep)) return undefined;
    for (const candidate of [base, `${base}.html`, path.join(base, "index.html")]) {
        const info = await stat(candidate).catch(() => undefined);
        if (info?.isFile()) return candidate;
    }
    return undefined;
}

function send(res, file, status, method) {
    const type = TYPES[path.extname(file).toLowerCase()] ?? "application/octet-stream";
    // Hashed build assets never change; everything else is checked on each visit.
    const cache = file.includes(`${path.sep}_astro${path.sep}`) ? "public, max-age=31536000, immutable" : "no-cache";
    res.writeHead(status, { "Content-Type": type, "Cache-Control": cache, "X-Content-Type-Options": "nosniff" });
    if (method === "HEAD") return res.end();
    createReadStream(file).pipe(res);
}

createServer(async (req, res) => {
    try {
        if (req.method !== "GET" && req.method !== "HEAD") {
            res.writeHead(405, { Allow: "GET, HEAD" }).end();
            return;
        }
        const url = new URL(req.url ?? "/", "http://localhost");
        if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
            res.writeHead(308, { Location: url.pathname.replace(/\/+$/, "") + url.search }).end();
            return;
        }
        const file = await resolveFile(url.pathname);
        if (file) return send(res, file, 200, req.method);
        const notFound = await resolveFile("/404");
        if (notFound) return send(res, notFound, 404, req.method);
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
    } catch {
        res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" }).end("Bad request");
    }
}).listen(port, "127.0.0.1", () => console.log(`${new Date().toISOString()} serving ${root} on 127.0.0.1:${port}`));
