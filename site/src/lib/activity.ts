import {
    ACTIVITY_DAYS,
    activityWindow,
    blendScores,
    percentileScores,
    shiftDay,
    type ActivityDay,
    type AiActivityFile,
    type GraphData,
} from "@jacklabbe/shared";

const DEFAULT_TIME_ZONE = "America/New_York";

export interface Activity {
    /** Every day of the last year, oldest first, scored 0–100. */
    days: ActivityDay[];
}

/**
 * One score per day for the last year: GitHub commits and AI coding activity, each ranked against its own busy days,
 * then blended so either one counts and both count more. Returns null when neither source loaded.
 */
export function buildActivity(graph: GraphData | null, ai: AiActivityFile | null, now = new Date()): Activity | null {
    if (!graph && !ai) return null;

    const { start, end } = activityWindow(ai?.timeZone ?? DEFAULT_TIME_ZONE, now);
    const inWindow = (date: string) => date >= start && date <= end;
    const commits = percentileScores(
        new Map((graph?.days ?? []).filter((day) => inWindow(day.date)).map((day) => [day.date, day.count])),
    );
    const aiScores = new Map((ai?.days ?? []).map((day) => [day.date, day.score / 100]));

    const days: ActivityDay[] = [];
    for (let offset = ACTIVITY_DAYS - 1; offset >= 0; offset--) {
        const date = shiftDay(end, -offset);
        const score = blendScores(commits.get(date) ?? 0, aiScores.get(date) ?? 0);
        days.push({ date, score: score > 0 ? Math.max(1, Math.round(score * 100)) : 0 });
    }

    return { days };
}
