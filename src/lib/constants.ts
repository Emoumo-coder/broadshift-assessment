export const APP_NAME = "MovieHub";
export const TMDB_API_URL = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_URL = "https://image.tmdb.org/t/p";
export const FAVORITES_STORAGE_KEY = "moviehub:favorites:v1";

export const QUERY_STALE_TIME = {
  lists: 5 * 60 * 1000,
  details: 10 * 60 * 1000,
  genres: 24 * 60 * 60 * 1000,
} as const;

export const MOVIE_SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most popular" },
  { value: "vote_average.desc", label: "Highest rated" },
  { value: "primary_release_date.desc", label: "Newest releases" },
  { value: "primary_release_date.asc", label: "Oldest releases" },
] as const;

export type MovieSortValue = (typeof MOVIE_SORT_OPTIONS)[number]["value"];
