import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/projects",
  }),
  schema: z.object({
    title: z.string(),
    date: z.string().optional(),
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
    external_url: z.string().optional(),
    image: z.string().optional(),
    featured: z.boolean().optional(),
  }),
});

const games = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.md",
    base: "./src/content/games",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    play_url: z.url(),
    source_url: z.url().optional(),
    // Colors of the play button, taken from the game itself.
    color: z.string(),
    card: z.string(),
    cover: z.string(),
    scenes: z.array(z.object({ name: z.string(), image: z.string() })),
  }),
});

const cv = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/cv" }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    experience: z
      .array(
        z.object({
          role: z.string(),
          institution: z.string(),
          period: z.string(),
          description: z.string(),
        })
      )
      .optional(),
    education: z
      .array(
        z.object({
          degree: z.string(),
          institution: z.string(),
          period: z.string(),
          thesis: z.string().optional(),
          description: z.string().optional(),
        })
      )
      .optional(),
  }),
});

export const collections = { posts, pages, projects, games, cv };
