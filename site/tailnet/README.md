# The site on the tailnet

A private copy of the site for Jack's own devices, served from the Mac mini and published only to his tailnet with
Tailscale Serve (not Funnel, so nothing is reachable from the internet).

- `serve.mjs` serves a built copy on `127.0.0.1:4330`, with the same clean URLs as Cloudflare Pages.
- `com.jacklabbe.site-tailnet.plist` keeps that server running from login.
- The published copy lives in `~/.local/share/jacklabbe-site`, outside the repo, so work in the repo doesn't change
  it until you publish.

## Publish a new version

From `site/`:

```sh
pnpm tailnet
```

This builds the site and copies `dist/` and `serve.mjs` into `~/.local/share/jacklabbe-site`. The server picks up the
new files on the next request; no restart needed.

## Install (once per Mac)

```sh
pnpm tailnet
cp tailnet/com.jacklabbe.site-tailnet.plist ~/Library/LaunchAgents/
launchctl bootstrap "gui/$(id -u)" ~/Library/LaunchAgents/com.jacklabbe.site-tailnet.plist
tailscale serve --bg --https=4443 http://127.0.0.1:4330
```

The site is then at `https://<this Mac's tailnet name>:4443`. `tailscale serve status` lists it. Tailscale keeps the
Serve setting across restarts.

## Remove

```sh
tailscale serve --https=4443 off
launchctl bootout "gui/$(id -u)/com.jacklabbe.site-tailnet"
rm ~/Library/LaunchAgents/com.jacklabbe.site-tailnet.plist
```

Logs: `~/Library/Logs/jacklabbe-site-tailnet.log`.
