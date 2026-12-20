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

The Mac mini's nightly job runs it with the GitHub data and then deploys the site. See
[`pipeline/nightly/README.md`](../../nightly/README.md).
