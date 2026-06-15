import type { MovieCardData } from "./movie-card";
import { MovieCard } from "./movie-card";

interface MovieGridProps {
  movies: MovieCardData[];
  className?: string;
}

export function MovieGrid({ movies, className = "" }: MovieGridProps) {
  return (
    <div
      className={`grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 ${className}`}
    >
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
