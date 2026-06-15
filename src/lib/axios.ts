import axios from "axios";

import { TMDB_API_URL } from "./constants";
import { env } from "./env";

export const tmdbClient = axios.create({
  baseURL: TMDB_API_URL,
  timeout: 12_000,
  params: {
    api_key: env.tmdbApiKey,
    language: "en-US",
  },
});

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      return "Your movie service key was not accepted. Check the key in your .env file.";
    }

    if (error.response?.status === 404) {
      return "We could not find that movie.";
    }

    if (error.code === "ECONNABORTED") {
      return "Movies are taking too long to load. Please try again.";
    }
  }

  return "We could not load movies right now. Please try again.";
}
