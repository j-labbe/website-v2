/**
 * Writes ai-activity.json: a 0–100 AI coding activity score for each day of the last year, read from prox's
 * ClickHouse. The site blends it with GitHub commits into one daily activity score.
 *
 * Runs on the Mac mini, the one machine that reaches ClickHouse, from a LaunchAgent (see README.md in this folder).
 * Only scores leave the machine: no token counts, requests, models, or project names.
 *
 *   pnpm --filter @jacklabbe/pipeline ai-activity            # write output/ai-activity.json
 *   pnpm --filter @jacklabbe/pipeline ai-activity --upload   # and put it in the jacklabbe-data R2 bucket
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { activityWindow, percentileScores, type AiActivityFile } from "@jacklabbe/shared";

const TIME_ZONE = process.env.ACTIVITY_TIME_ZONE ?? "America/New_York";
const OUTPUT = resolve(import.meta.dirname, "../../output/ai-activity.json");
const BUCKET_OBJECT = "jacklabbe-data/ai-activity.json";

const home = (path: string) => path.replace(/^~(?=\/)/, homedir());

/** The same lookup proxlytics uses: an explicit URL, or the one prox's run.sh exports. */
function clickhouseUrl(): string {
    const explicit = process.env.PROX_CAPTURE_CLICKHOUSE_URL;
    if (explicit) return explicit.replace(/\/+$/, "");
    const runScript = readFileSync(join(homedir(), "prox/run.sh"), "utf8");
    const match = [...runScript.matchAll(/^export PROX_CAPTURE_CLICKHOUSE_URL="?([^"\n]*)"?$/gm)].at(-1);
    if (!match) throw new Error("No ClickHouse URL: set PROX_CAPTURE_CLICKHOUSE_URL or export it in ~/prox/run.sh");
    return match[1].replace(/\/+$/, "");
}

/**
 * Active 15-minute periods per local day. Counting periods with any request, rather than requests or tokens, measures
 * time spent working and isn't inflated when several capture sources record the same request.
 *
 * It reads request times from the base tables, not the usage view proxlytics uses. The view removes copies of a request
 * seen by more than one capture source with joins that run the NAS's ClickHouse out of memory, and a copy can't add a
 * period that its original didn't. The tables are requests (every captured request) and request_enrichment rows that
 * matched no request (requests seen only through OpenTelemetry), which is what the view combines.
 */
async function activePeriodsPerDay(start: string, end: string): Promise<Map<string, number>> {
    const passwordFile = home(process.env.PROX_CAPTURE_CLICKHOUSE_PASSWORD_FILE ?? "~/.prox-clickhouse-password");
    const url = new URL(clickhouseUrl());
    url.searchParams.set("database", process.env.PROX_CAPTURE_CLICKHOUSE_DATABASE ?? "prox");
    url.searchParams.set("readonly", "1");
    url.searchParams.set("max_execution_time", "120");
    url.searchParams.set("max_memory_usage", String(500 * 1024 * 1024));
    url.searchParams.set("param_tz", TIME_ZONE);
    url.searchParams.set("param_start", start);
    url.searchParams.set("param_end", end);

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "X-ClickHouse-User": process.env.PROX_CAPTURE_CLICKHOUSE_USER ?? "prox",
            "X-ClickHouse-Key": readFileSync(passwordFile, "utf8").trim(),
        },
        body: `SELECT toString(toDate(ts, {tz:String})) AS day, uniqExact(toStartOfFifteenMinutes(ts)) AS periods
               FROM (
                   SELECT ts FROM requests WHERE ts >= toDateTime({start:Date}, {tz:String}) - INTERVAL 1 DAY
                   UNION ALL
                   SELECT at AS ts FROM request_enrichment
                   WHERE active AND matched_request_key = '' AND at >= toDateTime({start:Date}, {tz:String}) - INTERVAL 1 DAY
               )
               WHERE toDate(ts, {tz:String}) BETWEEN {start:Date} AND {end:Date}
               GROUP BY day
               FORMAT JSONEachRow`,
        signal: AbortSignal.timeout(150_000),
    });
    if (!response.ok) throw new Error(`ClickHouse ${response.status}: ${(await response.text()).slice(0, 300)}`);

    const counts = new Map<string, number>();
    for (const line of (await response.text()).split("\n")) {
        if (!line) continue;
        const row = JSON.parse(line) as { day: string; periods: string | number };
        counts.set(row.day, Number(row.periods));
    }
    return counts;
}

async function main() {
    const { start, end } = activityWindow(TIME_ZONE);
    const counts = await activePeriodsPerDay(start, end);
    // An empty answer means something is wrong upstream; keep the last good file rather than publish nothing.
    if (counts.size === 0) throw new Error(`No AI activity found from ${start} to ${end}`);
    const scores = percentileScores(counts);

    const file: AiActivityFile = {
        generatedAt: new Date().toISOString(),
        timeZone: TIME_ZONE,
        rangeStart: start,
        rangeEnd: end,
        days: [...scores]
            .map(([date, score]) => ({ date, score: Math.max(1, Math.round(score * 100)) }))
            .sort((a, b) => a.date.localeCompare(b.date)),
    };

    mkdirSync(resolve(OUTPUT, ".."), { recursive: true });
    writeFileSync(OUTPUT, `${JSON.stringify(file)}\n`);
    console.log(`[ai-activity] ${file.days.length} active days from ${file.rangeStart} to ${file.rangeEnd}`);

    if (process.argv.includes("--upload")) {
        execFileSync(
            "wrangler",
            ["r2", "object", "put", BUCKET_OBJECT, "--file", OUTPUT, "--content-type", "application/json", "--remote"],
            { stdio: "inherit" },
        );
        console.log(`[ai-activity] Uploaded to ${BUCKET_OBJECT}`);
    }
}

main().catch((error) => {
    console.error("[ai-activity] Failed:", error instanceof Error ? error.message : error);
    process.exit(1);
});
