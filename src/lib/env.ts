const apiKey = import.meta.env.VITE_TMDB_API_KEY?.trim();

export const env = {
  tmdbApiKey: apiKey ?? "",
  hasTmdbApiKey: Boolean(apiKey && apiKey !== "your_tmdb_api_key_here"),
} as const;
