import type { CollectionEntry } from "astro:content";
import { postFilter } from "./postFilter";
import { slugifyStr } from "./slugify";

type Tag = {
  tag: string;
  tagName: string;
};

/**
 * Builds a de-duplicated, sorted tag list from both posts and projects.
 *
 * - Drafts and scheduled posts are excluded via `postFilter()`
 * - `tag` is the slug used in URLs; `tagName` is the original label for display
 * - Uniqueness is based on the slug (so differently-cased labels collapse);
 *   post labels win since they are collected first
 */
export function getAllTags(
  posts: CollectionEntry<"posts">[],
  projects: CollectionEntry<"projects">[]
): Tag[] {
  const labels = [
    ...posts.filter(postFilter).flatMap(post => post.data.tags ?? []),
    ...projects.flatMap(project => project.data.tags ?? []),
  ];

  return labels
    .map(tag => ({ tag: slugifyStr(tag), tagName: tag }))
    .filter(
      (value, index, self) =>
        self.findIndex(tag => tag.tag === value.tag) === index
    )
    .sort((tagA, tagB) => tagA.tag.localeCompare(tagB.tag));
}
