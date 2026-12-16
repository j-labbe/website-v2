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
];

/** Kept quiet on purpose: a footer link only, not in the page list or the header. */
export const contactLink = { href: "/contact", label: "Contact" };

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
        "Commits and AI coding sessions for the last year, scored 0 to 100 each day against my own busiest days.",
};
