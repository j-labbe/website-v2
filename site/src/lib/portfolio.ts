import type { GraphData, PipelineMeta, ProjectEntry, ProjectsFile } from "@jacklabbe/shared";
import { hiddenRepos } from "../data/site";

/*
 * Data from the GitHub pipeline (pipeline/), read once at build time. The site is rebuilt after each pipeline run,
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

let cached: Promise<{ graph: GraphData | null; projects: ProjectsFile | null; meta: PipelineMeta | null }> | null =
    null;

export function loadPortfolio() {
    cached ??= Promise.all([
        getJson<GraphData>("graph.json"),
        getJson<ProjectsFile>("projects.json"),
        getJson<PipelineMeta>("meta.json"),
    ]).then(([graph, projects, meta]) => ({ graph, projects, meta }));
    return cached;
}

/** Public, non-fork repositories with a description, most recently active first. */
export function publicRepos(file: ProjectsFile | null): ProjectEntry[] {
    if (!file) return [];
    return file.projects
        .filter((p) => !p.isPrivate && !p.isFork && p.url && p.description && !hiddenRepos.includes(p.name))
        .sort((a, b) => b.lastActiveAt.localeCompare(a.lastActiveAt));
}
