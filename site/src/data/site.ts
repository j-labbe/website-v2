/*
 * Words on the site.
 *
 * PLACEHOLDER COPY: lines marked "placeholder" are stand-ins written while Gemini 4 Neon was out of quota
 * (2026-12-15). The bio is Jack's text from the previous site. Replace the placeholders before launch.
 */

export const site = {
    name: "Jack Labbe",
    role: "Software / AI Engineer",
    url: "https://jacklabbe.com",
    email: "jack.labbe@icloud.com",
    // placeholder
    description: "Jack Labbe is a software and AI engineer working across data, AI, and full-stack engineering.",
    bio: [
        "I'm a software engineer who builds things that solve real problems. I work across data, AI, and full stack engineering, building everything from search platforms and custom tooling to iOS apps that people actually use.",
        "Currently I'm experimenting with what AI can do in production; things like fine-tuning tone and output in large-scale LLM deployments to building APIs that connect MCP servers and semantic search for seamless, data-rich experiences.",
    ],
    /** Shown on the Work with me page and its landing link. Set to false to say you're booked. */
    available: true,
};

export interface PageLink {
    href: string;
    label: string;
    /** One short line under the label on the landing page. */
    description: string;
}

export const pages: PageLink[] = [
    { href: "/resume", label: "Resume", description: "Experience, skills, and education" }, // placeholder
    { href: "/blog", label: "Blog", description: "Notes and write-ups" }, // placeholder
    { href: "/projects", label: "Projects", description: "Client work and open source" }, // placeholder
    { href: "/work", label: "Work with me", description: "Open to new projects" }, // placeholder
];

export const profiles = [
    { href: "https://github.com/j-labbe", label: "GitHub" },
    { href: "https://linkedin.com/in/jack-labbe", label: "LinkedIn" },
    { href: `mailto:${site.email}`, label: "Email" },
];

/** Public repositories to leave off the Projects page. */
export const hiddenRepos = ["neetcode-submissions", "git-demo", "website-v2", "wedding-website"];

// placeholder: everything below
export const work = {
    intro: "I take on a small number of projects at a time, usually putting AI into a product that already has users, or building the data and search underneath it.",
    services: [
        {
            title: "AI features in production",
            body: "Taking an LLM feature from a demo to something you can ship: retrieval, prompts, evaluation, and the controls that keep output on tone.",
        },
        {
            title: "Data platforms and search",
            body: "Pipelines, warehouses, and semantic search that people can query without asking an engineer.",
        },
        {
            title: "Full-stack web and iOS apps",
            body: "Web apps, internal tools, and iOS apps, built end to end and handed over with docs.",
        },
    ],
    steps: [
        { title: "Email me", body: "A few lines on what you're building and where it's stuck." },
        { title: "Scope it", body: "A short call to agree on the problem and what done looks like." },
        { title: "Get a plan", body: "A written plan with the cost and timeline before any work starts." },
    ],
    closing: "Email is the fastest way to reach me.",
};

// placeholder
export const projectsCopy = {
    clientNote: "Client work is written up without client names, and screenshots are redacted.",
    activityNote:
        "Commits and AI coding sessions for the last year, scored 0 to 100 each day against my own busiest days.",
};
