import { readFile } from "node:fs/promises";
import type { AiActivityFile, GraphData, PipelineMeta, ProjectEntry, ProjectsFile } from "@jacklabbe/shared";
import { hiddenRepos } from "../data/site";

/*
 * Data from the pipelines in pipeline/ (GitHub, and AI activity from the Mac mini), read once at build time. The site is rebuilt after each pipeline run,
 * so pages stay static and nothing loads after the page appears. A failed fetch gives null and the page shows an
 * empty state instead of failing the build.
 */

export const DATA_ORIGIN = "https://data.jacklabbe.com";

async function getJson<T>(file: string): Promise<T | null> {
    try {
        const response = await fetch(`${DATA_ORIGIN}/${file}`, { signal: AbortSignal.timeout(10_000) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return (await response.json()) as T;
    } catch (error) {
        console.warn(`[portfolio] Could not load ${file}:`, error);
        return null;
    }
}

/** AI_ACTIVITY_FILE points at a local ai-activity.json, to preview the chart before uploading one. */
async function getAiActivity(): Promise<AiActivityFile | null> {
    const localFile = process.env.AI_ACTIVITY_FILE;
    if (!localFile) return getJson<AiActivityFile>("ai-activity.json");
    return JSON.parse(await readFile(localFile, "utf8")) as AiActivityFile;
}

interface Portfolio {
    graph: GraphData | null;
    projects: ProjectsFile | null;
    meta: PipelineMeta | null;
    aiActivity: AiActivityFile | null;
}

let cached: Promise<Portfolio> | null = null;

export function loadPortfolio(): Promise<Portfolio> {
    cached ??= Promise.all([
        getJson<GraphData>("graph.json"),
        getJson<ProjectsFile>("projects.json"),
        getJson<PipelineMeta>("meta.json"),
        getAiActivity(),
    ]).then(([graph, projects, meta, aiActivity]) => ({ graph, projects, meta, aiActivity }));
    return cached;
}

/** Public, non-fork repositories with a description, most recently active first. */
export function publicRepos(file: ProjectsFile | null): ProjectEntry[] {
    if (!file) return [];
    return file.projects
        .filter((p) => !p.isPrivate && !p.isFork && p.url && p.description && !hiddenRepos.includes(p.name))
        .sort((a, b) => b.lastActiveAt.localeCompare(a.lastActiveAt));
}
