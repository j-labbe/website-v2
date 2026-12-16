/*
 * PLACEHOLDER RESUME: the companies, dates, and highlights below are samples for refining the layout.
 * Replace every entry with real ones. Keep client names out; say "Client A" where a client matters.
 */

export interface Role {
    title: string;
    company: string;
    location?: string;
    start: string;
    /** Omit for a current role. */
    end?: string;
    highlights: string[];
}

export const summary =
    "Software and AI engineer. I lead projects from the first conversation to production, and I'm happiest where AI, data, and product meet.";

export const experience: Role[] = [
    {
        title: "Senior Software Engineer, AI",
        company: "Company A",
        location: "Remote",
        start: "2024",
        highlights: [
            "Led the build of an LLM answer engine over internal documents for Client A, from prototype to production.",
            "Designed the evaluation set and release checks that gate every prompt and model change.",
            "Built APIs that connect MCP servers to semantic search across several data sources.",
        ],
    },
    {
        title: "Software Engineer",
        company: "Company B",
        start: "2022",
        end: "2024",
        highlights: [
            "Built a search platform over a multi-million-row catalog, replacing keyword search with hybrid ranking.",
            "Owned the data pipeline that feeds it, including backfills and monitoring.",
        ],
    },
    {
        title: "iOS Engineer",
        company: "Company C",
        start: "2020",
        end: "2022",
        highlights: ["Shipped and maintained an iOS app in SwiftUI with offline sync and HealthKit integration."],
    },
];

export const skills = [
    { group: "Languages", items: ["TypeScript", "Python", "Swift", "Rust", "SQL"] },
    { group: "AI", items: ["LLM applications", "Retrieval and semantic search", "MCP", "Evaluation"] },
    { group: "Data", items: ["Postgres", "DuckDB", "Pipelines"] },
    { group: "Platforms", items: ["Cloudflare", "AWS", "iOS", "Node"] },
];

export const education = [{ school: "University name", degree: "B.S., Computer Science", year: "2020" }];
