import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Display order of the archive's sections.
export const categories = ["Decent", "Certified Smashers", "Mainstream Consumption", "Monitoring"] as const;

// One Markdown file per title in src/content/watchlist/; the file name is the
// URL slug and the body is the review.
const watchlist = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/watchlist" }),
  schema: z.object({
    title: z.string(),
    category: z.enum(categories),
    format: z.enum(["TV series", "OVA", "Film"]),
    studio: z.string().optional(),
    year: z.number().int().optional(),
    episodes: z.number().int().optional(),
    rating: z.number().min(1).max(10).optional(), // omitted until assessed
    favorite: z.boolean().default(false),
  }),
});

export const collections = { watchlist };
