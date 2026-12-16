import {
    blendScores,
    percentileScores,
    type ActivityDay,
    type AiActivityFile,
    type GraphData,
} from "@jacklabbe/shared";

const DAYS = 365;
const DEFAULT_TIME_ZONE = "America/New_York";

export interface Activity {
    /** Every day of the last year, oldest first, scored 0–100. */
    days: ActivityDay[];
    hasCommits: boolean;
    hasAi: boolean;
}

/**
 * One score per day for the last year: GitHub commits and AI coding activity, each ranked against its own busy days,
 * then blended so either one counts and both count more. Returns null when neither source loaded.
 */
export function buildActivity(graph: GraphData | null, ai: AiActivityFile | null, now = new Date()): Activity | null {
    if (!graph && !ai) return null;

    const commits = percentileScores(new Map((graph?.days ?? []).map((day) => [day.date, day.count])));
    const aiScores = new Map((ai?.days ?? []).map((day) => [day.date, day.score / 100]));

    const end = new Intl.DateTimeFormat("en-CA", { timeZone: ai?.timeZone ?? DEFAULT_TIME_ZONE }).format(now);
    const days: ActivityDay[] = [];
    for (let offset = DAYS - 1; offset >= 0; offset--) {
        const date = shiftDay(end, -offset);
        const score = blendScores(commits.get(date) ?? 0, aiScores.get(date) ?? 0);
        days.push({ date, score: score > 0 ? Math.max(1, Math.round(score * 100)) : 0 });
    }

    return { days, hasCommits: commits.size > 0, hasAi: aiScores.size > 0 };
}

/** "YYYY-MM-DD" moved by a number of days. */
function shiftDay(day: string, delta: number): string {
    const date = new Date(`${day}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + delta);
    return date.toISOString().slice(0, 10);
}
