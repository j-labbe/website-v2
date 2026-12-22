import type { GraphData, ProjectsFile } from "@jacklabbe/shared";
import { site } from "../../data/site";
import { DATA_ORIGIN } from "../portfolio";
import type { WebMCPSnapshot } from "./types";

let pending: Promise<WebMCPSnapshot> | null = null;

async function getJson<T>(file: string): Promise<T | null> {
    try {
        const response = await fetch(`${DATA_ORIGIN}/${file}`, { signal: AbortSignal.timeout(12_000) });
        return response.ok ? ((await response.json()) as T) : null;
    } catch {
        return null;
    }
}

/** Fetched on the first tool call, not on page load, so visitors who never use WebMCP download nothing. */
export function loadSnapshot(): Promise<WebMCPSnapshot> {
    pending ??= Promise.all([getJson<GraphData>("graph.json"), getJson<ProjectsFile>("projects.json")]).then(
        ([graph, projects]) => {
            const snapshot = { about: site.bio.join(" "), graph, projects };
            // Let a later call retry if both requests failed.
            if (!graph && !projects) pending = null;
            return snapshot;
        },
    );
    return pending;
}
