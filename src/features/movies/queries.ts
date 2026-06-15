import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { QUERY_STALE_TIME } from "../../lib/constants";
import { env } from "../../lib/env";
import { fetchGenres, fetchMovieDetails, fetchMovieList, fetchMovies } from "./api";
import type { MovieListType, MovieSearchFilters } from "./types";

export const movieQueryKeys = {
  all: ["movies"] as const,
  lists: () => [...movieQueryKeys.all, "lists"] as const,
  list: (type: MovieListType) => [...movieQueryKeys.lists(), type] as const,
  genres: () => [...movieQueryKeys.all, "genres"] as const,
  search: (filters: MovieSearchFilters) =>
    [...movieQueryKeys.all, "search", filters] as const,
  details: (movieId: number) =>
    [...movieQueryKeys.all, "details", movieId] as const,
};

export function useMovieList(type: MovieListType) {
  return useQuery({
    queryKey: movieQueryKeys.list(type),
    queryFn: () => fetchMovieList(type),
    staleTime: QUERY_STALE_TIME.lists,
    enabled: env.hasTmdbApiKey,
  });
}

export function useGenres() {
  return useQuery({
    queryKey: movieQueryKeys.genres(),
    queryFn: fetchGenres,
    staleTime: QUERY_STALE_TIME.genres,
    enabled: env.hasTmdbApiKey,
  });
}

export function useMovies(filters: MovieSearchFilters) {
  return useQuery({
    queryKey: movieQueryKeys.search(filters),
    queryFn: () => fetchMovies(filters),
    staleTime: QUERY_STALE_TIME.lists,
    placeholderData: keepPreviousData,
    enabled: env.hasTmdbApiKey,
  });
}

export function useMovieDetails(movieId: number) {
  return useQuery({
    queryKey: movieQueryKeys.details(movieId),
    queryFn: () => fetchMovieDetails(movieId),
    staleTime: QUERY_STALE_TIME.details,
    enabled: env.hasTmdbApiKey && Number.isInteger(movieId) && movieId > 0,
  });
}
