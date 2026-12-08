import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Category folders under src/content/watchlist/, mapped to their display
// names. Key order is the order of the archive's sections.
export const categories = {
  decent: "Decent",
  "certified-smashers": "Certified Smashers",
  mainstream: "Mainstream Consumption",
  monitoring: "Monitoring",
} as const;

export type CategoryKey = keyof typeof categories;

// A title's category is the folder its file sits in.
export function categoryOf(filePath: string | undefined): CategoryKey {
  const folder = filePath?.split("/").at(-2) ?? "";
  if (!(folder in categories)) throw new Error(`"${filePath}" is not in a known category folder: ${Object.keys(categories).join(", ")}`);
  return folder as CategoryKey;
}

// One Markdown file per title in src/content/watchlist/<category>/; the file
// name is the URL slug and the body is the review.
const watchlist = defineCollection({
  loader: glob({
    pattern: "*/*.md",
    base: "./src/content/watchlist",
    generateId: ({ entry }) => entry.split("/").at(-1)!.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    format: z.enum(["TV series", "OVA", "Film"]),
    studio: z.string().optional(),
    year: z.number().int().optional(),
    episodes: z.number().int().optional(),
    rating: z.number().min(1).max(10).optional(), // omitted until assessed
    favorite: z.boolean().default(false),
  }),
});

export const collections = { watchlist };
