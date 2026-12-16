/**
 * Daily activity, as a 0–100 score per day. Raw counts never leave the machine that has them: each source is turned
 * into a score relative to its own busy days before it is published or blended.
 */

/** ai-activity.json: the AI coding activity score per day, written by pipeline/src/ai-activity. */
export interface AiActivityFile {
    /** ISO 8601 time the file was written. */
    generatedAt: string;
    /** IANA time zone the days are counted in, e.g. "America/New_York". */
    timeZone: string;
    /** "YYYY-MM-DD", first and last day covered. */
    rangeStart: string;
    rangeEnd: string;
    /** Days with any activity. A day in range that is missing scored 0. */
    days: ActivityDay[];
}

export interface ActivityDay {
    /** "YYYY-MM-DD" */
    date: string;
    /** 0–100 */
    score: number;
}

/** Days in the activity window. */
export const ACTIVITY_DAYS = 365;

/**
 * The window both the exporter and the site use: the last 365 complete days in a time zone, ending yesterday, as
 * "YYYY-MM-DD". Ending yesterday keeps a half-finished today out of the chart and out of the ranking.
 */
export function activityWindow(timeZone: string, now = new Date()): { start: string; end: string } {
    const today = new Intl.DateTimeFormat("en-CA", { timeZone }).format(now);
    const end = shiftDay(today, -1);
    return { start: shiftDay(end, -(ACTIVITY_DAYS - 1)), end };
}

/** "YYYY-MM-DD" moved by a number of calendar days. */
export function shiftDay(day: string, delta: number): string {
    const date = new Date(`${day}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + delta);
    return date.toISOString().slice(0, 10);
}

/**
 * Scores each day 0–1 by its percentile rank among the active days: the busiest days score 1, the quietest active day
 * scores 1/n, and days with nothing score 0. Ranks rather than ratios, so one extreme day doesn't flatten the rest.
 */
export function percentileScores(counts: ReadonlyMap<string, number>): Map<string, number> {
    const active = [...counts.values()].filter((count) => count > 0).sort((a, b) => a - b);
    const scores = new Map<string, number>();
    for (const [date, count] of counts) {
        if (count <= 0) continue;
        scores.set(date, upperBound(active, count) / active.length);
    }
    return scores;
}

/**
 * Blends two 0–1 scores so that activity in either source counts and activity in both counts more:
 * 1 − (1 − a)(1 − b). A day with only commits or only AI work keeps its own score.
 */
export function blendScores(a: number, b: number): number {
    return 1 - (1 - a) * (1 - b);
}

/** Number of sorted values less than or equal to the target. */
function upperBound(sorted: number[], target: number): number {
    let low = 0;
    let high = sorted.length;
    while (low < high) {
        const mid = (low + high) >> 1;
        if (sorted[mid] <= target) low = mid + 1;
        else high = mid;
    }
    return low;
}
