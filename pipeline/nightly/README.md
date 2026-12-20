# Nightly site data

The Projects page's activity chart blends two daily feeds, and the site reads both from the `jacklabbe-data` R2 bucket
(served at data.jacklabbe.com) when it builds. One LaunchAgent on the Mac mini makes both every night at 00:30 local
time, then starts the site's deploy so the page picks them up:

1. GitHub contributions and repos (`graph.json`, `projects.json`, `meta.json`), from `src/run.ts`, using the Mac's
   `gh` login.
2. AI coding activity (`ai-activity.json`), from `src/ai-activity/run.ts`, read from prox's ClickHouse on the NAS. Only
   the Mac mini reaches it.
3. The `Deploy Site` workflow on master, started with `gh workflow run`.

It runs on the Mac mini rather than on a GitHub schedule because GitHub turns scheduled workflows off in a public repo
after 60 days without a commit.

## Install (once)

The job runs from its own clone of the repo, so it never touches a working copy.

```bash
git clone https://github.com/j-labbe/website-v2.git ~/.local/share/jacklabbe-site-data
cd ~/.local/share/jacklabbe-site-data && pnpm install
pnpm --filter @jacklabbe/pipeline exec wrangler login        # once, in the browser
gh auth login                                                 # once, with the repo and workflow scopes
cp pipeline/nightly/com.jacklabbe.site-data.plist ~/Library/LaunchAgents/
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.jacklabbe.site-data.plist
```

Run it now: `launchctl kickstart gui/$(id -u)/com.jacklabbe.site-data`. Logs: `~/Library/Logs/jacklabbe-site-data.log`.
Stop it: `launchctl bootout gui/$(id -u)/com.jacklabbe.site-data`.

It is a per-user job: after a restart it waits until you log in. It runs Node from nvm
(`~/.nvm/versions/node/v26.15.1`), the same Node as the proxlytics LaunchAgent. macOS grants local network access per
program, and under launchd only that Node reaches ClickHouse; Homebrew's fails with "fetch failed". After changing nvm's
Node version, update the PATH in the plist and copy it again.
