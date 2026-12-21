/*
 * The resume page. Built from Jack's September 2026 resumes (the Blue Origin and SpaceX variants in
 * ~/projects/personal/jack-resume on the MacBook). Clients are described, never named.
 */

import type { ImageMetadata } from "astro";
import proxlyticsInsights from "../assets/projects/proxlytics/insights.png";
import proxlyticsLimits from "../assets/projects/proxlytics/limits.png";
import proxlyticsModels from "../assets/projects/proxlytics/models.png";
import proxlyticsProjects from "../assets/projects/proxlytics/projects.png";
import proxlyticsUsage from "../assets/projects/proxlytics/usage.png";
import tartletHero from "../assets/projects/tartlet/hero.png";

/** Every Venue Builder render, by file name. */
const venueRenders = import.meta.glob<{ default: ImageMetadata }>("../assets/projects/venue-builder/*.webp", {
    eager: true,
});
const venue = (file: string) => {
    const image = venueRenders[`../assets/projects/venue-builder/${file}.webp`];
    if (!image) throw new Error(`resume.ts: no Venue Builder render named ${file}.webp`);
    return image.default;
};

/** The summary at the top of the page. Written by Claude (Dec 16 2026); Muse Wonder wrote the first version. */
export const summary =
    "Full-stack and AI engineer focused on building end-to-end systems that solve important problems. I operate across the entire stack, moving from data and backend APIs through the AI layer to the frontend experience. I lead discovery and architecture on both short and long engagements, always building for the long term so systems remain scalable, secure, and reliable.";

/** "YYYY-MM" */
type Month = string;

export interface Engagement {
    /** A description of the client, never its name. */
    client: string;
    sector: string;
    internal?: boolean;
    /** Months active. Leave both out until known; the card then shows no length. */
    start?: Month;
    /** Omit for ongoing work. */
    end?: Month;
    /**
     * A red "High velocity" tag beside the sector, for standout pace. "whole" when the project was delivered fast,
     * "parts" when only some of it was (its tooltip says so).
     */
    highVelocity?: "whole" | "parts";
    /** Jack led ("lead") or co-led ("co-lead") discovery, architecture, and direction. Shows a blue tag. */
    lead?: "lead" | "co-lead";
    /** A blog post about it, by its path under /blog (e.g. "my-post" or "archive/homelab"). */
    post?: string;
    /** What was wrong before, in one or two short lines. Shown with the solution above the bullets when the card opens. */
    problem?: string;
    /** What was built to fix it. Shown with the problem. With sub-projects, set these on each sub-project instead. */
    solution?: string;
    stack: string[];
    /** Bullets for the engagement as a whole. With sub-projects, these sit above them; leave empty if none. */
    highlights: string[];
    /** Separate projects within one client, each with its own bullets. Most recent first. */
    projects?: SubProject[];
}

/** One project within a client engagement. */
export interface SubProject {
    /** A description of the project, never the client's name. */
    name: string;
    /** The kind of work, such as "AI engineering" or "Data engineering". */
    kind: string;
    start?: Month;
    /** Omit for ongoing work. Only shown when start is set. */
    end?: Month;
    /** Tags beside the kind of work, as on the engagement cards. */
    lead?: "lead" | "co-lead";
    highVelocity?: boolean;
    /** A blog post about it, by its path under /blog. */
    post?: string;
    /** What was wrong before, and what was built to fix it. Shown above the bullets. */
    problem?: string;
    solution?: string;
    highlights: string[];
}

export interface Role {
    title: string;
    start: string;
    end?: string;
}

export interface Project {
    name: string;
    link?: string;
    start: string;
    end?: string;
    stack?: string[];
    /** A blog post about it, by its path under /blog. The name links there. */
    post?: string;
    /** What was wrong before, and what was built to fix it. Shown above the bullets on the resume and projects page. */
    problem?: string;
    solution?: string;
    highlights: string[];
    /** Screenshots shown in a sideways-scrolling strip under the bullets. Crop out anything private first. */
    images?: { src: ImageMetadata; alt: string; caption?: string }[];
}

export const employer = {
    name: "Eigen X, LLC",
    location: "King of Prussia, PA",
    roles: [
        { title: "Senior Full Stack Software Engineer", start: "Jan 2025" },
        { title: "Consultant, Software & Data Engineering", start: "Jul 2023", end: "Jan 2025" },
    ] satisfies Role[],
};

/**
 * Most recent first. A client served in both roles is one engagement.
 * Dates come from project folder and commit dates on the MacBook (Dec 2026), corrected by Jack where he knew them
 * (public education, pension). The others are still estimates to confirm.
 */
// Problem and solution lines by Gemini 4 Neon (Dec 20 2026). Jack rewrote many of them himself (Dec 21 2026).
export const engagements: Engagement[] = [
    {
        client: "International environmental non-profit",
        sector: "Non-profit",
        start: "2023-07",
        highVelocity: "parts",
        lead: "lead",
        stack: ["LangGraph", "LangChain", "Snowflake", "React", "NLP", "TLA+", "OpenAI", "Salesforce", "Tableau", "Docker"],
        highlights: ["Longest engagement, managing multiple projects for the client."],
        // Split and dated by Jack (Dec 16 2026). Most recent start first.
        projects: [
            {
                name: "Grant data ingestion application",
                problem: "Three problems: 1. Grant data arrives in unknown, varied shapes and needs a lot of manual work before loading into database, 2. Search tagging took hours of expert human time, 3. Organization research took hours of expert human time.",
                solution: "AI powered ingestion app with agents to: map unknown grant data to a standard schema, draft & research organization info. OpenAI Decisions for automated grant data tagging.",
                kind: "Software, AI, and architecture",
                start: "2026-05",
                lead: "lead",
                highVelocity: true,
                highlights: [
                    "Led client discovery with nonprofit stakeholders, translating operational pain points into requirements and prototypes that defined the application's scope.",
                    "Led roadmap, architecture, client delivery, and full-stack development as the sole active developer for an AI ingestion application in early internal rollout.",
                    "Applied TLA+ model checking and designed agent feedback loops to ship features faster, with minimal bugs and in line with the product vision.",
                    "Designed a LangGraph and LangChain profiling workflow on the OpenAI API that maps unknown data shapes to a standardized schema.",
                    "Established validation gates that reject incompatible inputs and route uncertain mappings to human review before deterministic execution.",
                    "Built a React interface that let nontechnical users compare source data with parsed output before approving transformation rules.",
                    "Developed internal-use full stack applications to enable non-technical users to own critical business processes, including AI powered data annotation.",
                    "Implemented AI grant tagging with criteria-based auto-approval before batch uploads to downstream systems.",
                ],
            },
            {
                name: "Grant search platform",
                problem: "Previous method of searching 80k grants and 250k keywords was not accurate, took a long time to refine criteria, and had limitations in results.",
                solution: "Internal search platform using NLP extraction, relevance scoring, and custom indexing, with a React frontend and API running hosted in Snowflake (due to constraints).",
                kind: "Software engineering",
                start: "2025-03",
                end: "2025-08",
                lead: "lead",
                highVelocity: true,
                highlights: [
                    "Built an internal search platform across 250k keywords and 80k grants using NLP extraction, relevance scoring, and custom indexing.",
                    "Deployed the search platform's React frontend and backend API as Docker microservices on separate compute nodes.",
                ],
            },
            {
                name: "Analytics and organization-wide data platform",
                kind: "Data engineering and platform admin",
                start: "2023-07",
                highlights: [
                    "Serve as the ongoing data engineer and platform administrator for the analytics team and organization-wide data work.",
                    "Developed a robust ETL process in Salesforce to routinely transfer data into Snowflake, incorporating an error notification system for seamless data flow.",
                    "Trained 4 to 6 BI analysts in tailored sessions to build Snowflake reports without engineering support.",
                    "Gathered pain points about raw data ingestion, which led to the grant data ingestion application.",
                ],
            },
            {
                name: "Analytics hub modernization",
                problem: "Organization moving reporting from Qlik to Tableau. Data was spread across many disparate systems.",
                solution: "Deployed Snowflake as the central data repository and moved and improved data transformations into Snowflake for efficiency and scalability.",
                kind: "Data engineering",
                start: "2023-07",
                highlights: [
                    "Modernized the analytics hub, moving reporting from Qlik to Tableau with Snowflake as the data platform.",
                    "Spearheaded migration of data transformation logic from Tableau Prep to Snowflake, resulting in a 98% efficiency improvement, greater scalability, and streamlined data governance.",
                ],
            },
        ],
    },
    {
        client: "AI RFP response platform",
        problem: "RFP responses were written by hand and would take days to produce. AI could generate them, but the output was unreliable and needed human review.",
        solution: "AI platform that uses a mix of custom tools, instructions, a corpus of past RFP documents indexed and vectorized by tags, and organized into a folder structure making it easy for agents to search and find relevant information. Writing agents generated drafts using company tone and style.",
        sector: "Internal product",
        internal: true,
        start: "2026-03",
        end: "2026-06",
        highVelocity: "whole",
        lead: "lead",
        stack: ["LangGraph", "LangSmith", "Pydantic", "BM25", "Anthropic", "OpenAI"],
        highlights: [
            "Led product strategy, feature development, maintenance, and support for an agentic RFP platform used by partners and senior directors.",
            "Built a human-in-the-loop planning workflow that lets users refine and approve response strategy, technical scope, phasing, and positioning before document generation.",
            "Built a model-agnostic system with Pydantic-validated tools and BM25/cosine retrieval across several hundred prior RFPs, with swappable Anthropic, OpenAI, and local models.",
            "Developed LangGraph orchestration for technical and general writing agents and used LLM-as-judge evaluations, deterministic checks, and end-to-end RFP trials to validate output behavior and format.",
            "Instrumented LangGraph agent flows with LangSmith tracing to monitor costs and evaluate behavior during tuning.",
        ],
    },
    {
        client: "Specialty pharmaceutical company",
        problem: "Vendor and platform migration due to contract expiration resulting from unreliability. PDF API needed to serve files adhering to strict legal and compliance requirements, with a constrained EC2 instance and high concurrency.",
        solution: "Intelligent coordination of caching with distributed locking and a bounded worker queue rendering PDFs on a constrained EC2 instance (political reasons) with semi-automated CD pipeline.",
        sector: "Pharmaceutical",
        start: "2026-01",
        end: "2026-04",
        highVelocity: "whole",
        lead: "lead",
        stack: ["AWS EC2", "Redis", "Docker", "Load testing"],
        highlights: [
            "Led end-to-end architecture & design, load testing, releases, and support for a PDF API service on a constrained t2.micro EC2 instance, sized for client-estimated peaks near 800 concurrent users.",
            "Reduced response times to under 5 ms by adding a Redis cache.",
            "Implemented a bounded worker-thread queue and distributed locks to coordinate concurrent rendering and cache refreshes.",
            "Established a CD pipeline using prebuilt Docker images to stabilize deployments on the constrained instance.",
        ],
    },
    {
        client: "Employee experience application",
        problem: "Employee metrics and reporting were inaccessible and slow. Joined a team that began building a new internal application, but didn't know how to optimize performance between database and frontend, while maintaining row-level security.",
        solution: "Backend API that preloads several reporting periods per response to cut network requests, plus a GitHub Actions pipeline that blocks failed releases.",
        sector: "Internal product",
        internal: true,
        start: "2025-05",
        end: "2026-07",
        stack: ["DuckDB", "Snowflake", "Apache Iceberg", "GitHub Actions", "Docker", "React", "TypeScript"],
        highlights: [
            "Led backend API delivery and load testing for an employee application used by 300+ people daily.",
            "Partnered with data and frontend engineers to launch the application, then handled most releases and shared production support.",
            "Designed hierarchical API responses that preload multiple reporting periods on the client, reducing network requests when users switch views.",
            "Built a GitHub Actions pipeline that blocked failed releases and published Docker images to GitHub Container Registry.",
        ],
    },
    {
        client: "Large United States public education institution",
        problem: "Data hub moving to Snowflake + Informatica. Massive constraints due to improper communication by outside parties.",
        solution: "Pivoted mid-project to use a multithreaded Python data pipeline in Snowflake which cut downstream latency 40 percent, validated upstream data before jobs running, and reduced manual intervention. REST and SOAP integrations supported an ERP cutover.",
        sector: "Education",
        start: "2024-12",
        end: "2025-07",
        highVelocity: "whole",
        lead: "co-lead",
        stack: [
            "Python",
            "Snowpark",
            "Snowflake",
            "Informatica",
            "OpenTelemetry",
            "Workday",
            "Oracle",
            "Ellucian Banner",
            "REST",
            "SOAP",
        ],
        highlights: [
            "Replaced serial Informatica execution with multithreaded Python orchestration in Snowflake, reducing downstream latency 40%.",
            "Consolidated disparate metadata into a single orchestration and monitoring platform.",
            "Developed and deployed an intelligent validation layer to proactively verify upstream data readiness, substantially decreasing job failures and ensuring data consistency across downstream processes.",
            "Integrated Informatica audit logs into downstream processes, automating previously manual triggers and ensuring timely, reliable data delivery.",
            "Instrumented data workflows with OpenTelemetry logging and critical-error email alerts.",
            "Delivered REST and SOAP integrations between legacy and replacement Workday, Oracle, and Ellucian Banner systems to support a full ERP cutover under a month-long emergency deadline.",
        ],
    },
    {
        client: "Fortune 500 security company",
        problem: "Data was split across six external platforms, manual workflows took over 100 hours a month, and trust in the reporting data was low.",
        solution: "Secure environment using python pipelines to combine all six platforms, with automated ETL, audit logging, and a master data management web app, all feeding a suite of reporting dashboards.",
        sector: "Security",
        start: "2023-09",
        end: "2025-04",
        lead: "lead",
        stack: ["Snowflake", "Snowpark", "Python", "MDM"],
        highlights: [
            "Architected and implemented a secure enterprise-grade Snowflake environment for a cloud data platform initiative, ensuring compliance with industry best practices and governance standards.",
            "Consolidated siloed data sources by developing Snowflake-native ingestion pipelines using Python and Snowpark, centralizing data from six external platforms, enabling comprehensive analytics and reporting.",
            "Automated manual workflows through robust ETL pipeline development, reducing manual effort by over 100 hours per month and accelerating business user time-to-insight.",
            "Designed and built an intuitive Master Data Management (MDM) web application, significantly increasing data trust among business users and reducing manual efforts around data quality processing.",
            "Implemented a comprehensive audit logging framework, providing detailed lineage tracking, improving data quality monitoring, and accelerating issue resolution.",
        ],
    },
    {
        client: "United States government-chartered banking institution",
        problem: "Regulated reports over tens of millions of Sybase rows had to move to a replacement system before a congressional deadline.",
        solution: "On-time report migration with no disruption, backed by logging, alerts, and monitoring, plus laid groundwork for a real-time Apache Kafka platform.",
        sector: "Banking",
        start: "2024-02",
        end: "2024-08",
        stack: ["Sybase", "Apache Kafka", "Monitoring"],
        highlights: [
            "Migrated regulated reports between legacy and replacement systems over tens of millions of daily, weekly, and monthly Sybase transaction rows, meeting a congressional deadline without disruption.",
            "Instrumented data pipelines and reporting workflows with logging, alerts, and monitoring.",
            "Led architecture work with stakeholders and developers for a real-time data platform using Apache Kafka.",
        ],
    },
    {
        client: "National public retirement pension",
        problem: "Platform restrictions blocked embedded analytics for over 2,000 monthly users.",
        solution: "Custom authentication broker service using a handshake between two services to enable embedded analytics.",
        sector: "Public pension",
        start: "2024-09",
        end: "2024-09",
        stack: ["JWT", "Embedded analytics", "Microservices", "Security"],
        highlights: [
            "Built a custom authentication broker with a JWT handshake between two services, enabling embedded analytics for 2,000+ monthly users despite platform restrictions.",
        ],
    },
];

export const projects: Project[] = [
    // Personal project bullets written by Muse Wonder (Dec 2026). Problem and solution lines here and above by Gemini 4 Neon
    // (Dec 20 2026); the Venue Builder problem and Tartlet's problem and solution are Jack's own.
    {
        name: "Tartlet",
        link: "https://tartlet.io",
        start: "Nov 2026",
        stack: ["TypeScript", "React", "Express", "Cloudflare Workers", "WorkOS", "MCP"],
        problem:
            "Agents run on the machine they're installed on. Some agents need to perform long-running tasks that tie up the host machine.",
        solution:
            "Created Tartlet, an agents-first platform that provides a way for IT admins to allow agents to spin up and down their own virtual machines on a host Mac, isolating workloads on self-hosted hardware. Distributes storage across multiple hosts using intelligent file syncing.",
        // Tartlet's bullets by Gemini 4 Neon (Dec 20 2026).
        highlights: [
            "Built a TypeScript, React, and Express admin console on Tart and Orchard that places VMs in two bays per Mac and logs every admin action.",
            "Created Tartlet Cloud on Cloudflare Workers and WorkOS to sign people in and enroll servers by device code without seeing VM data or sending commands.",
            "Released @tartlet/cli on npm with trusted publishing and provenance for signing in, opening SSH sessions, copying files, and connecting VS Code to VMs.",
        ],
        // The tartlet.io hero (Dec 20 2026).
        images: [
            {
                src: tartletHero,
                alt: "The tartlet.io hero: \"The control center for your agents' Macs\", above a Mac host card with one running agent VM and one empty bay.",
            },
        ],
    },
    {
        name: "Prox",
        // Prox and Proxlytics lines and bullets by Gemini 4 Neon from Jack's descriptions (Dec 21 2026).
        problem: "AI tools write request logs and local databases on each Mac. Nothing collects that data into one place for usage analysis or future training.",
        solution: "Prox reads those logs and databases on each Mac as requests run and sends the data over Tailscale to the hub. The hub cleans the data and writes it into ClickHouse.",
        start: "Jul 2026",
        stack: ["Go", "Swift", "ClickHouse", "OpenTelemetry", "Tailscale"],
        highlights: [
            "Extended an open source Go proxy to read coding tool databases, logs, and OpenTelemetry events, redact secrets, and send usage over Tailscale through a hub to ClickHouse; a Swift menu bar app shows status.",
            "Queued batches on disk at each Mac until a hub acknowledges them and at the hub until ClickHouse confirms inserts, with segment deduplication tokens so crash retries do not create duplicates.",
            "Replaced full SQL rebuilds with incremental Go updates for changed telemetry and cut median refresh time in a local test for 10 new requests from 2.6 seconds to 95 milliseconds.",
            "Set design decisions and acceptance checks to move capture off a request-path proxy without reading provider tokens, and compared output against old proxy data while agents built to those checks.",
        ],
    },
    {
        name: "Proxlytics",
        problem: "AI usage spans multiple model providers with no single view of requests, tokens, tools, or subscription limits. Raw data in ClickHouse does not show how to make agent runs and tools more efficient.",
        solution: "Proxlytics is a dashboard that reads data from ClickHouse to track requests, tokens, models, tools, sessions, and subscription limits over time. It runs as a progressive web app on a phone over Tailscale.",
        start: "Jul 2026",
        stack: ["React", "TypeScript", "ClickHouse", "Server-sent events", "Web Push", "PWA", "Tailscale"],
        highlights: [
            "Built a React and TypeScript dashboard with an in-process ClickHouse API that runs on a phone over Tailscale and sends encrypted Web Push alerts at 90 percent of weekly subscription usage.",
            "Redesigned 16-query refreshes that hit a small NAS memory cap by combining read-only ClickHouse queries, caching past days separately from today, serializing heavy queries, and canceling queries with no waiting browser.",
            "Streamed new captures to the live tab over server-sent events, where viewers with the same filter share one polling loop that reads only newly inserted data and removes duplicates.",
            "Replayed dashboard steps on old and new code against a memory-capped local ClickHouse copy, found wrong totals that showed no error, stopped caching mid-response errors as empty results, and added a regression test.",
        ],
        // From Jack's MacBook screenshots (Dec 16 2026). The project names in the projects view are pixelated and
        // blurred, because they name private and client repositories.
        images: [
            {
                src: proxlyticsUsage,
                alt: "Usage overview: API-equivalent value, requests, sessions, and tokens, with tokens by model per day.",
            },
            {
                src: proxlyticsModels,
                alt: "Requests by provider and daily API-equivalent value, above a table of usage per model.",
            },
            { src: proxlyticsInsights, alt: "Insight cards above a heatmap of requests by weekday and hour." },
            {
                src: proxlyticsProjects,
                alt: "Tokens per project with the names blurred, tool calls by agents, requests by client app, and response timing per model.",
            },
            { src: proxlyticsLimits, alt: "Weekly subscription limits left for each coding agent." },
        ],
    },
    {
        name: "Venue Builder",
        problem: "Hard to visualize venue decorations. Wanted interactive environment to move items around in. Pushing the limits of frontier model 3D capabilities.",
        solution: "Offline 3D venue model rebuilt from a public scan in three.js and Unreal Engine, with tools to place real-size decor and export floor plans.",
        start: "Sep 2026",
        stack: ["TypeScript", "React", "three.js", "Python", "Unreal Engine", "C++"],
        highlights: [
            "Rebuilt the wedding venue as an offline 3D model from its public scan and added real size placement for tables, flowers, signs, and decor.",
            "Replaced a broken scan downloader with a Python extractor, converted Z-up coordinates to Y-up, and determined the undocumented cubemap face order through mesh tests.",
            "Built drag, snap, rotate, undo, redo, and floor plan PNG export tools and planned 12 guest tables with 128 seats and aisle clearance checks.",
        ],
        // Jack's OceanCliff renders (Dec 16 2026), with his titles and alt text as he wrote them.
        images: [
            {
                src: venue("01-ballroom-at-blue-hour"),
                caption: "Ballroom at blue hour",
                alt: "A chandelier and strings of lights glow above the dance floor as the bay turns violet beyond OceanCliff’s windows.",
            },
            {
                src: venue("02-the-aisle-at-sunset"),
                caption: "The aisle at sunset",
                alt: "Long shadows fall across a white wedding aisle as the sun sets over the water.",
            },
            {
                src: venue("03-dinner-by-the-bay"),
                caption: "Dinner by the bay",
                alt: "The setting sun glints on the water behind a table set with hydrangeas and blue stemware.",
            },
            {
                src: venue("04-above-the-cliffs"),
                caption: "Above the cliffs",
                alt: "The stone mansion and its gardens sit above the rocky shoreline in a view from the bay.",
            },
            {
                src: venue("05-the-courtyard"),
                caption: "The courtyard",
                alt: "A fountain and garden beds stand outside the gabled stone entrance to OceanCliff.",
            },
            {
                src: venue("06-the-ceremony-lawn"),
                caption: "The ceremony lawn",
                alt: "White chairs flank an aisle across the grass to a pergola overlooking the bay.",
            },
            {
                src: venue("07-blue-hydrangeas"),
                caption: "Blue hydrangeas",
                alt: "Blue and ivory hydrangeas rise from a gold bowl among pale blue goblets and votive candles.",
            },
            {
                src: venue("08-a-place-at-the-table"),
                caption: "A place at the table",
                alt: "Silver napkin rings gather blue linen beside matching stemware and white china.",
            },
            {
                src: venue("09-the-vaulted-ceiling"),
                caption: "The vaulted ceiling",
                alt: "A crystal chandelier hangs under a canopy of tiny lights with the sun low through the ballroom windows.",
            },
            {
                src: venue("10-late-afternoon-light"),
                caption: "Late afternoon light",
                alt: "Golden light crosses the ballroom floor toward the curved stone wall and doorway opposite the bay.",
            },
            {
                src: venue("11-chandelier-detail"),
                caption: "Chandelier detail",
                alt: "Strings of lights fan out beside a crystal chandelier against the vaulted ceiling.",
            },
            {
                src: venue("12-candlelit-table"),
                caption: "Candlelit table",
                alt: "Candles glow between blue goblets and a hydrangea centerpiece beside the water at dusk.",
            },
        ],
    },
    {
        name: "Pool heater integration",
        problem: "Pool heater setup only worked through the vendor's phone app and cloud.",
        solution: "Reverse engineering the app code found standard ESP32 Bluetooth setup with no security. Mac tools find the pool heater and connect it to Wi-Fi.",
        start: "Oct 2026",
        stack: ["Reverse engineering", "Python", "Bluetooth LE", "ESP32"],
        highlights: [
            "Reverse engineered the heater app from its React Native Hermes bundle and decompiled about one million lines without installing the app.",
            "Traced cloud pre-registration, a filtered Bluetooth LE scan, and Wi-Fi provisioning and found standard ESP-IDF BLE provisioning with no security on the ESP32 module.",
            "Wrote Python and Bash tools that used the app filter to scan and provision the heater from a Mac.",
        ],
    },
    {
        name: "My Workout Sync",
        problem: "Over a million Apple Health and workout GPS records stay on the iPhone, with no good way to export them for analytics.",
        solution: "iOS app that processes records on the iPhone with DuckDB and Apache Arrow and exports them.",
        start: "Mar 2025",
        stack: ["Swift", "HealthKit", "Apache Arrow", "DuckDB"],
        end: "Dec 2025",
        highlights: [
            "Built a Swift iOS app that exported Apple Health and workout GPS data for fitness dashboards and large-scale analytics.",
            "Processed more than 1 million HealthKit records on-device with Apache Arrow and DuckDB C APIs.",
            "Diagnosed beta failures with Firebase Crashlytics during TestFlight distribution.",
        ],
    },
    {
        name: "Eigen X Dashboard Portal",
        problem: "The company client portal ran on a slow legacy codebase.",
        solution: "Gatsby and React rebuild that loads about 60 percent faster, with checks that catch slowdowns.",
        link: "https://portal.eigenx.com",
        start: "Jul 2023",
        end: "May 2024",
        stack: ["Gatsby", "React", "TypeScript"],
        highlights: [
            "Led a Gatsby, React, and TypeScript portal rebuild that improved load speed about 60%.",
            "Migrated the legacy codebase to SSR and SSG patterns that improved interaction time about 80%.",
            "Established build-time checks, performance budgets, and telemetry to catch regressions as the portal grew.",
        ],
    },
    {
        name: "Homelab",
        problem: "Personal data and backups needed home storage reachable from any device, without paying for cloud storage.",
        solution: "Self-built Unraid server reached privately over Tailscale for backups and the Prox ClickHouse database. A Mac mini runs CI runners and background services.",
        post: "archive/homelab",
        start: "2020",
        stack: ["Unraid", "Tailscale", "ClickHouse", "Synology", "Mac mini", "Docker"],
        highlights: [
            "Started a homelab in 2020 on a self built Unraid server to keep personal data and backups at home instead of in the cloud.",
            "Hosted the ClickHouse database that Prox writes to on the homelab and reached it privately over Tailscale.",
            "Ran self hosted CI runners and background services on a Mac mini.",
        ],
    },
];

export const skills = [
    {
        group: "Languages and frameworks",
        items: ["TypeScript", "JavaScript", "Python", "SQL", "React", "Next.js", "Node.js", "FastAPI", "Pydantic"],
    },
    {
        group: "AI and data",
        items: [
            "OpenAI",
            "Anthropic",
            "Ollama",
            "LangChain",
            "LangGraph",
            "LangSmith",
            "RAG",
            "scikit-learn",
            "NLTK",
            "Snowflake",
            "Apache Iceberg",
            "DuckDB",
            "Redis",
            "PostgreSQL",
            "pgvector",
            "MongoDB",
        ],
    },
    {
        group: "Platforms and integration",
        items: [
            "REST",
            "GraphQL",
            "Salesforce",
            "Workday",
            "Oracle",
            "Ellucian Banner",
            "Sybase",
            "AWS EC2",
            "S3",
            "Docker",
            "GitHub Actions",
            "OpenTelemetry",
            "PostHog",
            "Sentry",
            "Git",
        ],
    },
    { group: "Certifications", items: ["SnowPro Core (Snowflake)"] },
];

export const education = [
    {
        school: "Saint Joseph's University",
        degree: "B.S., Business Administration",
        detail: "Majors: Finance, Business Intelligence & Analytics",
        year: "2023",
    },
    {
        school: "Harvard University",
        degree: "CS50x: Introduction to Computer Science",
        detail: "Certificate of completion",
        year: "2022",
    },
];
