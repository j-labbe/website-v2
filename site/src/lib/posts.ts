import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

/** Published posts, newest first. Drafts show up in `astro dev` only. */
export async function getPosts(): Promise<Post[]> {
    const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
    return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Current posts and the archive from the 2022 site, each newest first. */
export async function getPostGroups(): Promise<{ current: Post[]; archived: Post[] }> {
    const posts = await getPosts();
    return {
        current: posts.filter((post) => !post.data.archived),
        archived: posts.filter((post) => post.data.archived),
    };
}

/** Minutes to read at 230 words a minute, never less than one. */
export function readingMinutes(post: Post): number {
    const words = (post.body ?? "").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 230));
}

/** A post's URL path. Page transitions match a post's title in lists to its heading by this path. */
export function postPath(post: Post): string {
    return `/blog/${post.id}`;
}
