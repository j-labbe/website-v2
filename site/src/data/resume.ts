/*
 * The resume page. Built from Jack's September 2026 resume (the Blue Origin variant in ~/projects/personal/jack-resume
 * on the MacBook), with a few bullets from the SpaceX variant. Clients are described, never named.
 */

export interface ClientGroup {
    /** A description of the client, never its name. */
    client: string;
    highlights: string[];
}

export interface Role {
    title: string;
    start: string;
    /** Omit for a current role. */
    end?: string;
    groups: ClientGroup[];
}

export interface Employer {
    name: string;
    location: string;
    roles: Role[];
}

export interface Project {
    name: string;
    link?: string;
    start: string;
    end?: string;
    highlights: string[];
}

export const experience: Employer[] = [
    {
        name: "Eigen X, LLC",
        location: "King of Prussia, PA",
        roles: [
            {
                title: "Senior Full Stack Software Engineer",
                start: "Jan 2025",
                groups: [
                    {
                        client: "International environmental non-profit",
                        highlights: [
                            "Led client discovery with nonprofit stakeholders, translating operational pain points into requirements and prototypes that defined the application's scope.",
                            "Led roadmap, architecture, client delivery, and full-stack development as the sole active developer for an AI ingestion application in early internal rollout.",
                            "Designed a LangGraph and LangChain profiling workflow that maps unfamiliar grant data to a standard schema, using Snowflake Cortex Inference to meet client security requirements.",
                            "Established validation gates that reject incompatible inputs and route uncertain mappings to human review before deterministic execution.",
                            "Built a React interface that let nontechnical users compare source data with parsed output before approving transformation rules.",
                            "Implemented AI grant tagging with criteria-based auto-approval before batch uploads to downstream systems.",
                        ],
                    },
                    {
                        client: "AI RFP response application (internal)",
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
                        highlights: [
                            "Led end-to-end design, load testing, releases, and support for a PDF API service on a constrained t2.micro EC2 instance, sized for client-estimated peaks near 800 concurrent users.",
                            "Reduced response times to under 5 ms by adding a Redis cache.",
                            "Implemented a bounded worker-thread queue and distributed locks to coordinate concurrent rendering and cache refreshes.",
                            "Established a CD pipeline using prebuilt Docker images to stabilize deployments on the constrained instance.",
                        ],
                    },
                    {
                        client: "Employee experience application",
                        highlights: [
                            "Led backend API delivery and load testing for an employee application used by 300+ people daily.",
                            "Partnered with data and frontend engineers to launch the application, then handled most releases and shared production support.",
                            "Designed hierarchical API responses that preload multiple reporting periods on the client, reducing network requests when users switch views.",
                            "Built a GitHub Actions pipeline that blocked failed releases and published Docker images to GitHub Container Registry.",
                        ],
                    },
                    {
                        client: "Large United States public education institution",
                        highlights: [
                            "Replaced serial Informatica execution with multithreaded Python orchestration in Snowflake, reducing downstream latency 40%.",
                            "Consolidated disparate metadata into a single orchestration and monitoring platform.",
                            "Instrumented data workflows with OpenTelemetry logging and critical-error email alerts.",
                        ],
                    },
                ],
            },
            {
                title: "Consultant, Software & Data Engineering",
                start: "Jul 2023",
                end: "Jan 2025",
                groups: [
                    {
                        client: "International environmental non-profit",
                        highlights: [
                            "Built an internal search platform across 250k keywords and 80k grants using NLP extraction, relevance scoring, and custom indexing.",
                            "Deployed the search platform's React frontend and backend API as Docker microservices on separate compute nodes.",
                            "Trained 4 to 6 BI analysts in tailored sessions to build Snowflake reports without engineering support.",
                        ],
                    },
                    {
                        client: "ERP migration clients",
                        highlights: [
                            "Delivered REST and SOAP integrations between legacy and replacement Workday, Oracle, and Ellucian Banner systems to support full ERP cutovers under month-long emergency deadlines.",
                        ],
                    },
                    {
                        client: "United States government-chartered banking institution",
                        highlights: [
                            "Migrated regulated reports between legacy and replacement systems over tens of millions of daily, weekly, and monthly Sybase transaction rows, meeting a congressional deadline without disruption.",
                            "Instrumented data pipelines and reporting workflows with logging, alerts, and monitoring.",
                            "Led architecture work with stakeholders and developers for a real-time data platform using Apache Kafka.",
                        ],
                    },
                    {
                        client: "National public retirement pension",
                        highlights: [
                            "Built a custom authentication broker with a JWT handshake between two services, enabling embedded analytics for 2,000+ monthly users despite platform restrictions.",
                        ],
                    },
                ],
            },
        ],
    },
];

export const projects: Project[] = [
    {
        name: "My Workout Sync",
        start: "Mar 2025",
        end: "Dec 2025",
        highlights: [
            "Built a Swift iOS app that exported Apple Health and workout GPS data for fitness dashboards and large-scale analytics.",
            "Processed more than 1 million HealthKit records on-device with Apache Arrow and DuckDB C APIs.",
            "Diagnosed beta failures with Firebase Crashlytics during TestFlight distribution.",
        ],
    },
    {
        name: "Eigen X Dashboard Portal",
        link: "https://portal.eigenx.com",
        start: "Jul 2023",
        end: "May 2024",
        highlights: [
            "Led a Gatsby, React, and TypeScript portal rebuild that improved load speed about 60%.",
            "Migrated the legacy codebase to SSR and SSG patterns that improved interaction time about 80%.",
            "Established build-time checks, performance budgets, and telemetry to catch regressions as the portal grew.",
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
