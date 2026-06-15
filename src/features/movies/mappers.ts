import type { FavoriteMovie, MovieSummary } from "./types";
import type { MovieCardData } from "./components/movie-card";

export function summaryToCard(movie: MovieSummary): MovieCardData {
  return {
    id: movie.id,
    title: movie.title,
    posterPath: movie.poster_path,
    releaseDate: movie.release_date,
    rating: movie.vote_average,
  };
}

export function favoriteToCard(movie: FavoriteMovie): MovieCardData {
  return {
    id: movie.id,
    title: movie.title,
    posterPath: movie.posterPath,
    releaseDate: movie.releaseDate,
    rating: movie.rating,
  };
}
