import type { AxiosRequestConfig } from "axios";

import { tmdbClient } from "../../lib/axios";
import type {
  GenreResponse,
  MovieDetails,
  MovieListType,
  MovieSearchFilters,
  MovieSearchResult,
  MovieSummary,
  PaginatedResponse,
} from "./types";

async function get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  const response = await tmdbClient.get<T>(url, config);
  return response.data;
}

export function fetchMovieList(
  type: MovieListType,
): Promise<PaginatedResponse<MovieSummary>> {
  return get(`/movie/${type}`, { params: { page: 1 } });
}

export function fetchGenres(): Promise<GenreResponse> {
  return get("/genre/movie/list");
}

export function fetchMovieDetails(movieId: number): Promise<MovieDetails> {
  return get(`/movie/${movieId}`, {
    params: {
      append_to_response: "similar,recommendations,release_dates",
    },
  });
}

function sortSearchResults(
  movies: MovieSummary[],
  sort: string,
): MovieSummary[] {
  return [...movies].sort((first, second) => {
    if (sort === "vote_average.desc") {
      return second.vote_average - first.vote_average;
    }

    if (sort === "primary_release_date.asc") {
      return first.release_date.localeCompare(second.release_date);
    }

    if (sort === "primary_release_date.desc") {
      return second.release_date.localeCompare(first.release_date);
    }

    return second.popularity - first.popularity;
  });
}

export async function fetchMovies(
  filters: MovieSearchFilters,
): Promise<MovieSearchResult> {
  const { query, genre, year, rating, sort, page } = filters;

  if (!query) {
    const data = await get<PaginatedResponse<MovieSummary>>("/discover/movie", {
      params: {
        page,
        include_adult: false,
        include_video: false,
        sort_by: sort,
        with_genres: genre || undefined,
        primary_release_year: year || undefined,
        "vote_average.gte": rating || undefined,
        "vote_count.gte": rating ? 50 : undefined,
      },
    });

    return {
      ...data,
      isClientFiltered: false,
      sourceTotalResults: data.total_results,
    };
  }

  const data = await get<PaginatedResponse<MovieSummary>>("/search/movie", {
    params: {
      page,
      query,
      include_adult: false,
      primary_release_year: year || undefined,
    },
  });

  const minimumRating = Number(rating) || 0;
  const genreId = Number(genre) || 0;
  const results = sortSearchResults(
    data.results.filter((movie) => {
      const matchesGenre = !genreId || movie.genre_ids.includes(genreId);
      const matchesRating = !minimumRating || movie.vote_average >= minimumRating;
      return matchesGenre && matchesRating;
    }),
    sort,
  );

  return {
    ...data,
    results,
    total_results: results.length,
    isClientFiltered: Boolean(genre || rating || sort !== "popularity.desc"),
    sourceTotalResults: data.total_results,
  };
}

export function getCertification(movie: MovieDetails): string | null {
  const usReleaseDates = movie.release_dates.results.find(
    (release) => release.iso_3166_1 === "US",
  );

  const certification = usReleaseDates?.release_dates.find(
    (release) => release.certification,
  )?.certification;

  return certification || null;
}

export function getRelatedMovies(movie: MovieDetails): MovieSummary[] {
  const similar = movie.similar.results;
  return (similar.length ? similar : movie.recommendations.results).slice(0, 10);
}
