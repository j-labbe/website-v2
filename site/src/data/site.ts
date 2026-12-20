/*
 * Words on the site.
 *
 * Gemini 4 Neon wrote the page copy (2026-12-20). The bio and the activity note are Jack's own words.
 */

export const site = {
    name: "Jack Labbe",
    role: "Full Stack & AI Engineer",
    url: "https://jacklabbe.com",
    email: "jack.labbe@icloud.com",
    description: "Jack Labbe is a full-stack and AI engineer. He builds data platforms, APIs, AI workflows, and apps.",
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
    { href: "/resume", label: "Resume", description: "Experience, skills, education, and PDF" },
    { href: "/blog", label: "Blog", description: "Posts and archive" },
    { href: "/projects", label: "Projects", description: "Client, personal, and open-source projects" },
    { href: "/contact", label: "Contact", description: "Email, GitHub, and LinkedIn" },
];

export const profiles = [
    { href: "https://github.com/j-labbe", label: "GitHub" },
    { href: "https://linkedin.com/in/jack-labbe", label: "LinkedIn" },
    { href: `mailto:${site.email}`, label: "Email" },
];

/**
 * Pull requests to other people's open source projects, newest first. The Projects page lists them above Jack's own
 * repositories. The title is the pull request's own; state says whether it was merged, so the row never overstates it.
 */
export const contributions: {
    repo: string;
    number: number;
    title: string;
    language: string;
    /** "YYYY-MM" */
    opened: string;
    state: "open" | "merged" | "closed";
}[] = [
    {
        repo: "Kludex/starlette",
        number: 3262,
        title: "Support reading config files from FIFO (Unix)",
        language: "Python",
        opened: "2026-05",
        state: "closed",
    },
];

/** Public repositories to leave off the Projects page. */
export const hiddenRepos = ["neetcode-submissions", "git-demo", "website-v2", "wedding-website"];

export const contact = {
    intro: "You can email me or find me on GitHub and LinkedIn.",
};

export const projectsCopy = {
    clientNote: "These write-ups leave out client names and show blurred or redacted screenshots.",
    activityNote:
        "Activity for the last year, scored 0 to 100 against my own busiest days.",
};
