import { Link } from "react-router-dom";

import { getReleaseYear } from "../../../lib/formatters";
import { PosterImage } from "./poster-image";
import { RatingBadge } from "./rating-badge";

export interface MovieCardData {
  id: number;
  title: string;
  posterPath: string | null;
  releaseDate: string;
  rating: number;
}

interface MovieCardProps {
  movie: MovieCardData;
  compact?: boolean;
}

export function MovieCard({ movie, compact = false }: MovieCardProps) {
  return (
    <article className="group min-w-0">
      <Link
        to={`/movies/${movie.id}`}
        className="block rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-blue-500 focus-visible:ring-offset-3"
        aria-label={`View details for ${movie.title}`}
      >
        <div className="relative overflow-hidden rounded-2xl bg-slate-100 shadow-[0_10px_28px_rgba(15,23,42,0.12)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_38px_rgba(15,23,42,0.18)]">
          <PosterImage
            path={movie.posterPath}
            alt={`${movie.title} poster`}
            className="w-full transition duration-500 group-hover:scale-[1.035]"
          />
          <RatingBadge
            rating={movie.rating}
            className="absolute right-2 top-2"
          />
        </div>
        <div className={compact ? "pt-2.5" : "pt-3"}>
          <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-slate-950 group-hover:text-blue-700">
            {movie.title}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            {getReleaseYear(movie.releaseDate)}
          </p>
        </div>
      </Link>
    </article>
  );
}
