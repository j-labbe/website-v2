# AI activity

`run.ts` reads prox's ClickHouse (read-only) and writes `ai-activity.json`: one 0–100 score per day for the last year.
A day's score is its rank among active days by the number of 15-minute periods with any AI request. Only the scores
leave the Mac mini. The site blends them with GitHub commits on the Projects page (`site/src/lib/activity.ts`).

It runs on the Mac mini because that is the machine that reaches ClickHouse. It uses the same settings as proxlytics:
`PROX_CAPTURE_CLICKHOUSE_URL` (default: the one exported in `~/prox/run.sh`) and the password in
`~/.prox-clickhouse-password`.

## Try it

```bash
pnpm --filter @jacklabbe/pipeline ai-activity          # writes pipeline/output/ai-activity.json
AI_ACTIVITY_FILE="$PWD/pipeline/output/ai-activity.json" pnpm --filter @jacklabbe/site dev   # preview the chart
```

## Run it daily

The LaunchAgent runs from its own clone of the repo, so it never touches a working copy.

```bash
git clone https://github.com/j-labbe/website-v2.git ~/.local/share/jacklabbe-ai-activity
cd ~/.local/share/jacklabbe-ai-activity && pnpm install
pnpm --filter @jacklabbe/pipeline exec wrangler login        # once, in the browser
pnpm --filter @jacklabbe/pipeline ai-activity --upload       # first upload
cp pipeline/src/ai-activity/com.jacklabbe.ai-activity.plist ~/Library/LaunchAgents/
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.jacklabbe.ai-activity.plist
```

It runs at 00:30 local time from `origin/master` and logs to `~/Library/Logs/jacklabbe-ai-activity.log`. It is a
per-user job: after a restart it waits until you log in.

It runs Node from nvm (`~/.nvm/versions/node/v26.13.0`), the same Node as the proxlytics LaunchAgent. macOS grants local
network access per program, and under launchd only that Node reaches ClickHouse; Homebrew's fails with "fetch failed".
After changing nvm's Node version, update the PATH in the plist and copy it again. The site picks up the new file at its daily
06:30 UTC deploy. To stop it: `launchctl bootout gui/$(id -u)/com.jacklabbe.ai-activity`.
