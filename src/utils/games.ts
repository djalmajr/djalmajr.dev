import { getCollection, type CollectionEntry } from "astro:content";

export type Game = CollectionEntry<"games">;

/** Slug shared across translations, e.g. `en/mare` → `mare`. */
export const getGameSlug = (game: Game) => game.id.split("/")[1];

/** The games of a locale, in the order of the list. Every game has every locale. */
export async function getGames(locale: string): Promise<Game[]> {
  const games = await getCollection("games", ({ id }) =>
    id.startsWith(`${locale}/`)
  );
  return games.sort((a, b) => a.data.order - b.data.order);
}
