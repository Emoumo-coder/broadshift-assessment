import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { EmptyState, ErrorState } from "../../../components/ui/state-message";
import { getErrorMessage } from "../../../lib/axios";
import type { MovieSummary } from "../types";
import { MovieCard } from "./movie-card";
import { MovieCardSkeleton } from "./movie-card-skeleton";

interface MovieSectionProps {
  id: string;
  title: string;
  movies?: MovieSummary[];
  isLoading: boolean;
  error: unknown;
  retry: () => void;
  searchParams: string;
}

export function MovieSection({
  id,
  title,
  movies,
  isLoading,
  error,
  retry,
  searchParams,
}: MovieSectionProps) {
  return (
    <section id={id} className="scroll-mt-28" aria-labelledby={`${id}-title`}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id={`${id}-title`} className="text-lg font-bold text-slate-950">
          {title}
        </h2>
        <Link
          to={`/search?${searchParams}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800"
        >
          View all
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
          {Array.from({ length: 5 }, (_, index) => (
            <MovieCardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <ErrorState
          compact
          title={`Could not load ${title.toLowerCase()}`}
          description={getErrorMessage(error)}
          actionLabel="Try again"
          onAction={retry}
        />
      ) : movies?.length ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
          {movies.slice(0, 5).map((movie) => (
            <MovieCard
              key={movie.id}
              movie={{
                id: movie.id,
                title: movie.title,
                posterPath: movie.poster_path,
                releaseDate: movie.release_date,
                rating: movie.vote_average,
              }}
              compact
            />
          ))}
        </div>
      ) : (
        <EmptyState
          compact
          title="No movies here yet"
          description="Check back soon for fresh picks."
        />
      )}
    </section>
  );
}
