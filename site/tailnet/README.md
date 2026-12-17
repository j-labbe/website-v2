# The dev server on the tailnet

While the site is in development, the Astro dev server runs on the Mac mini and Tailscale Serve publishes it to Jack's
tailnet only (not Funnel, so nothing is reachable from the internet). Jack can follow changes from any of his devices,
with live reload, while away from home. There is no production server here; the public site is Cloudflare Pages.

- `com.jacklabbe.site-dev.plist` runs `astro dev` from `~/website-v2/site` on `127.0.0.1:4321`, starts it at login,
  and restarts it if it stops.
- `astro.config.mjs` lets Vite accept `*.ts.net` host names, which it would otherwise reject.

## Install (once per Mac)

```sh
cp tailnet/com.jacklabbe.site-dev.plist ~/Library/LaunchAgents/
launchctl bootstrap "gui/$(id -u)" ~/Library/LaunchAgents/com.jacklabbe.site-dev.plist
tailscale serve --bg --https=4443 http://127.0.0.1:4321
```

The site is then at `https://<this Mac's tailnet name>:4443`. `tailscale serve status` lists it. Tailscale keeps the
Serve setting across restarts.

The dev server serves whatever is checked out in `~/website-v2`, so switching branches there switches what the tailnet
shows. After changing dependencies, restart it:

```sh
launchctl kickstart -k "gui/$(id -u)/com.jacklabbe.site-dev"
```

## Remove

```sh
tailscale serve --https=4443 off
launchctl bootout "gui/$(id -u)/com.jacklabbe.site-dev"
rm ~/Library/LaunchAgents/com.jacklabbe.site-dev.plist
```

Logs: `~/Library/Logs/jacklabbe-site-dev.log`.
