import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const blog = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        /** Set on a write-up of client work. The post then also appears on the Projects page. */
        project: z
            .object({
                /** Never a real client name. Use "Client A", "Client B". */
                client: z.string(),
                stack: z.array(z.string()),
            })
            .optional(),
        /** An old post from the 2022 site. Listed under Archive at the bottom of the blog, and left out of RSS. */
        archived: z.boolean().default(false),
        /** A sample post for refining the design. Delete these before real posts go up. */
        placeholder: z.boolean().default(false),
        draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
