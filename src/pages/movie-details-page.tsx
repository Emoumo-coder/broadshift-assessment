import { ArrowLeft, Star } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Skeleton } from "../components/ui/skeleton";
import { ErrorState } from "../components/ui/state-message";
import { FavoriteButton } from "../features/favorites/favorite-button";
import { getCertification, getRelatedMovies } from "../features/movies/api";
import { MovieCard } from "../features/movies/components/movie-card";
import { PosterImage } from "../features/movies/components/poster-image";
import { useMovieDetails } from "../features/movies/queries";
import { getErrorMessage } from "../lib/axios";
import {
  formatDate,
  formatLanguage,
  formatMoney,
  formatRating,
  formatRuntime,
  getImageUrl,
  getReleaseYear,
} from "../lib/formatters";

function DetailsSkeleton() {
  return (
    <div>
      <Skeleton className="mb-7 h-11 w-24" />
      <div className="grid gap-8 lg:grid-cols-[minmax(250px,380px)_1fr]">
        <Skeleton className="aspect-[2/3] w-full rounded-3xl" />
        <div className="space-y-5 pt-3">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-12 w-72" />
          <Skeleton className="mt-8 h-5 w-28" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-44 w-full" />
        </div>
      </div>
    </div>
  );
}

function MetadataRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-4 py-2 text-sm">
      <dt className="font-medium text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-800">{value}</dd>
    </div>
  );
}

export function MovieDetailsPage() {
  const navigate = useNavigate();
  const { movieId } = useParams();
  const numericMovieId = Number(movieId);
  const movieQuery = useMovieDetails(numericMovieId);

  if (!Number.isInteger(numericMovieId) || numericMovieId <= 0) {
    return (
      <ErrorState
        title="That movie could not be found"
        description="The movie link is not valid."
        actionLabel="Browse movies"
        onAction={() => navigate("/search")}
      />
    );
  }

  if (movieQuery.isLoading) return <DetailsSkeleton />;

  if (movieQuery.error || !movieQuery.data) {
    return (
      <ErrorState
        title="Movie details could not be loaded"
        description={getErrorMessage(movieQuery.error)}
        actionLabel="Try again"
        onAction={() => void movieQuery.refetch()}
      />
    );
  }

  const movie = movieQuery.data;
  const certification = getCertification(movie);
  const relatedMovies = getRelatedMovies(movie);
  const backdropUrl = getImageUrl(movie.backdrop_path, "original");
  const companies =
    movie.production_companies
      .slice(0, 3)
      .map((company) => company.name)
      .join(", ") || "Not available";

  return (
    <article className="relative isolate">
      {backdropUrl ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-cover bg-center opacity-[0.07]"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#f7f9fc]/50 to-[#f7f9fc]" />
        </div>
      ) : null}

      <Button
        variant="ghost"
        className="mb-7 -ml-3 text-slate-800"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back
      </Button>

      <div className="grid gap-8 lg:grid-cols-[minmax(280px,390px)_1fr] xl:gap-12">
        <div>
          <PosterImage
            path={movie.poster_path}
            alt={`${movie.title} poster`}
            size="w780"
            loading="eager"
            className="w-full overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.2)]"
          />
        </div>

        <div className="min-w-0 py-1 lg:py-3">
          <p className="text-sm font-semibold text-blue-700">
            {movie.status || "Movie"}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl xl:text-5xl">
            {movie.title}
          </h1>
          {movie.tagline ? (
            <p className="mt-3 text-base italic text-slate-500">
              “{movie.tagline}”
            </p>
          ) : null}

          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <span>{getReleaseYear(movie.release_date)}</span>
            <span aria-hidden="true">•</span>
            <span>{formatRuntime(movie.runtime)}</span>
            {certification ? (
              <>
                <span aria-hidden="true">•</span>
                <span>{certification}</span>
              </>
            ) : null}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Card className="flex min-h-12 items-center gap-2 px-4 py-2">
              <Star
                aria-hidden="true"
                className="size-5 fill-amber-400 text-amber-400"
              />
              <strong>{formatRating(movie.vote_average)}</strong>
              <span className="text-xs text-slate-500">
                ({movie.vote_count.toLocaleString()} votes)
              </span>
            </Card>
            <FavoriteButton movie={movie} />
          </div>

          <div className="my-7 h-px bg-slate-200" />

          <section aria-labelledby="overview-title">
            <h2 id="overview-title" className="text-lg font-bold">
              Overview
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700 sm:text-base">
              {movie.overview || "No overview is available for this movie."}
            </p>
          </section>

          <section className="mt-7" aria-labelledby="genres-title">
            <h2 id="genres-title" className="text-sm font-bold">
              Genres
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {movie.genres.length ? (
                movie.genres.map((genre) => (
                  <Badge key={genre.id}>{genre.name}</Badge>
                ))
              ) : (
                <span className="text-sm text-slate-500">Not available</span>
              )}
            </div>
          </section>

          <dl className="mt-7 max-w-3xl divide-y divide-slate-100">
            <MetadataRow label="Release date" value={formatDate(movie.release_date)} />
            <MetadataRow
              label="Language"
              value={formatLanguage(movie.original_language)}
            />
            <MetadataRow label="Budget" value={formatMoney(movie.budget)} />
            <MetadataRow label="Revenue" value={formatMoney(movie.revenue)} />
            <MetadataRow label="Companies" value={companies} />
          </dl>
        </div>
      </div>

      {relatedMovies.length ? (
        <section className="mt-14" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-5 text-xl font-extrabold">
            Similar movies
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {relatedMovies.slice(0, 5).map((relatedMovie) => (
              <MovieCard
                key={relatedMovie.id}
                movie={{
                  id: relatedMovie.id,
                  title: relatedMovie.title,
                  posterPath: relatedMovie.poster_path,
                  releaseDate: relatedMovie.release_date,
                  rating: relatedMovie.vote_average,
                }}
                compact
              />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
