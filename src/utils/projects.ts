import type { CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";
import { DEFAULT_LOCALE, Locales, type Locale } from "@/i18n/locales";

/**
 * Returns the locale a project belongs to, derived from its top-level folder
 * (`src/content/projects/<locale>/...`). Falls back to the default locale.
 */
export function getProjectLocale(project: CollectionEntry<"projects">): Locale {
  const segment = project.id.split("/")[0];
  return (Locales as readonly string[]).includes(segment)
    ? (segment as Locale)
    : DEFAULT_LOCALE;
}

/** Slug shared across translations, e.g. `en/frame` → `frame`. */
export function getProjectSlug(project: CollectionEntry<"projects">): string {
  return project.id.split("/").slice(1).join("/");
}

/**
 * Selects the projects to show for a given locale: the locale's own version
 * wins, with the default-locale (English) version as a fallback for any slug
 * missing a translation.
 */
export function getProjectsByLocale(
  projects: CollectionEntry<"projects">[],
  locale: string = DEFAULT_LOCALE
): CollectionEntry<"projects">[] {
  const bySlug = new Map<string, CollectionEntry<"projects">>();
  for (const project of projects) {
    const slug = getProjectSlug(project);
    const projectLocale = getProjectLocale(project);
    const existing = bySlug.get(slug);
    if (projectLocale === locale) {
      bySlug.set(slug, project);
    } else if (
      projectLocale === DEFAULT_LOCALE &&
      (!existing || getProjectLocale(existing) !== locale)
    ) {
      bySlug.set(slug, project);
    }
  }
  return [...bySlug.values()];
}

/** Projects sorted alphabetically by title. */
export function sortProjectsByTitle(
  projects: CollectionEntry<"projects">[]
): CollectionEntry<"projects">[] {
  return [...projects].sort((a, b) =>
    (a.data.title ?? "").localeCompare(b.data.title ?? "")
  );
}

/** Fully navigable URL for a project, locale- and base-aware. */
export function getProjectUrl(
  slug: string,
  locale: string = DEFAULT_LOCALE
): string {
  return getRelativeLocaleUrl(locale, `projects/${slug}`);
}
