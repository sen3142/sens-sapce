import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/posts",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(["Notes", "Articles", "Projects"]),
    draft: z.boolean().default(false),
    tags: z.array(z.string().min(1)).default([]),
    featured: z.boolean().default(false),
    repositoryUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    techStack: z.array(z.string()).default([]),
    status: z.enum(["In progress", "Active", "Maintained", "Archived"]).optional(),
    license: z.string().optional(),
  }),
});

export const collections = { posts };
