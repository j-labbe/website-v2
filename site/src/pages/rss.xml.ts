import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { site } from "../data/site";
import { getPostGroups } from "../lib/posts";

export async function GET(context: APIContext) {
    const { current: posts } = await getPostGroups();
    return rss({
        title: `${site.name} · Blog`,
        description: site.description,
        site: context.site ?? site.url,
        items: posts.map((post) => ({
            title: post.data.title,
            description: post.data.description,
            pubDate: post.data.date,
            link: `/blog/${post.id}`,
        })),
    });
}
