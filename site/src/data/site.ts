/*
 * Words on the site.
 *
 * PLACEHOLDER COPY: lines marked "placeholder" are stand-ins written while Gemini 4 Neon was out of quota
 * (2026-12-15). The bio is Jack's text from the previous site. Replace the placeholders before launch.
 */

export const site = {
    name: "Jack Labbe",
    role: "Full Stack & AI Engineer",
    url: "https://jacklabbe.com",
    email: "jack.labbe@icloud.com",
    // placeholder
    description: "Jack Labbe is a software and AI engineer working across data, AI, and full-stack engineering.",
    bio: [
        "I'm a full-stack and AI engineer who builds systems that solve real problems. I work across data platforms, backend APIs, AI workflows, and frontend apps, building everything from enterprise search and ingestion tools to macOS utilities and iOS apps that people actually use.",
        "Lately, I've been focused on making AI reliable in production. That includes designing agentic workflows with human-in-the-loop review, pairing LLMs with deterministic checks and formal verification, and building custom observability tools to track how models actually perform.",
    ],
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
    { href: "/contact", label: "Contact", description: "Email and profiles" }, // placeholder
];

export const profiles = [
    { href: "https://github.com/j-labbe", label: "GitHub" },
    { href: "https://linkedin.com/in/jack-labbe", label: "LinkedIn" },
    { href: `mailto:${site.email}`, label: "Email" },
];

/** Public repositories to leave off the Projects page. */
export const hiddenRepos = ["neetcode-submissions", "git-demo", "website-v2", "wedding-website"];

// placeholder
export const contact = {
    intro: "Email is the best way to reach me.",
};

// placeholder
export const projectsCopy = {
    clientNote: "Client work is written up without client names, and screenshots are redacted.",
    activityNote:
        "Activity for the last year, scored 0 to 100 against my own busiest days.",
};
