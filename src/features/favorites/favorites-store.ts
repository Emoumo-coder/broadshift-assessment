import { useSyncExternalStore } from "react";

import { FAVORITES_STORAGE_KEY } from "../../lib/constants";
import type { FavoriteMovie, MovieDetails } from "../movies/types";

let cachedFavorites: FavoriteMovie[] | null = null;
const listeners = new Set<() => void>();

function isFavoriteMovie(value: unknown): value is FavoriteMovie {
  if (!value || typeof value !== "object") return false;
  const movie = value as Partial<FavoriteMovie>;
  return (
    typeof movie.id === "number" &&
    typeof movie.title === "string" &&
    typeof movie.releaseDate === "string" &&
    typeof movie.rating === "number" &&
    typeof movie.savedAt === "string"
  );
}

function readFavorites(): FavoriteMovie[] {
  if (cachedFavorites) return cachedFavorites;

  try {
    const storedValue = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed: unknown = storedValue ? JSON.parse(storedValue) : [];
    cachedFavorites = Array.isArray(parsed) ? parsed.filter(isFavoriteMovie) : [];
  } catch {
    cachedFavorites = [];
  }

  return cachedFavorites;
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function writeFavorites(favorites: FavoriteMovie[]) {
  cachedFavorites = favorites;

  try {
    window.localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(favorites),
    );
  } catch {
    // Keep favorites available for this visit when storage is unavailable.
  }

  emitChange();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === FAVORITES_STORAGE_KEY) {
      cachedFavorites = null;
      readFavorites();
      emitChange();
    }
  });
}

export function toFavoriteMovie(movie: MovieDetails): FavoriteMovie {
  return {
    id: movie.id,
    title: movie.title,
    posterPath: movie.poster_path,
    backdropPath: movie.backdrop_path,
    releaseDate: movie.release_date,
    rating: movie.vote_average,
    overview: movie.overview,
    savedAt: new Date().toISOString(),
  };
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, readFavorites, () => []);

  return {
    favorites,
    isFavorite: (movieId: number) =>
      favorites.some((movie) => movie.id === movieId),
    toggleFavorite: (movie: FavoriteMovie) => {
      const exists = favorites.some((favorite) => favorite.id === movie.id);
      writeFavorites(
        exists
          ? favorites.filter((favorite) => favorite.id !== movie.id)
          : [movie, ...favorites],
      );
    },
  };
}
