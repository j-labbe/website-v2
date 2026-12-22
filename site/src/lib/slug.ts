/**
 * The page id for a project or client, made from its name: "Venue Builder" is "venue-builder". Shared links point at
 * these ids, so renaming an entry breaks links already shared.
 */
export function slug(name: string): string {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}
