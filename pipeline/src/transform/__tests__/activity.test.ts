import { blendScores, percentileScores } from "@jacklabbe/shared";
import { describe, expect, it } from "vitest";

describe("percentileScores", () => {
    it("ranks active days, ties share a rank, and empty days get no score", () => {
        const scores = percentileScores(
            new Map([
                ["2026-01-01", 0],
                ["2026-01-02", 2],
                ["2026-01-03", 50],
                ["2026-01-04", 2],
                ["2026-01-05", 9],
            ]),
        );
        expect(scores.has("2026-01-01")).toBe(false);
        expect(scores.get("2026-01-02")).toBe(0.5);
        expect(scores.get("2026-01-04")).toBe(0.5);
        expect(scores.get("2026-01-05")).toBe(0.75);
        expect(scores.get("2026-01-03")).toBe(1);
    });
});

describe("blendScores", () => {
    it("keeps a single source's score and raises a day with both", () => {
        expect(blendScores(0.6, 0)).toBeCloseTo(0.6);
        expect(blendScores(0, 0.6)).toBeCloseTo(0.6);
        expect(blendScores(0.5, 0.5)).toBeCloseTo(0.75);
        expect(blendScores(1, 0.2)).toBe(1);
    });
});
