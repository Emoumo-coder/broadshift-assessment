import { Heart } from "lucide-react";

import { Button } from "../../components/ui/button";
import { cn } from "../../lib/cn";
import type { MovieDetails } from "../movies/types";
import { toFavoriteMovie, useFavorites } from "./favorites-store";

interface FavoriteButtonProps {
  movie: MovieDetails;
  className?: string;
}

export function FavoriteButton({ movie, className }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(movie.id);

  return (
    <Button
      className={cn("min-w-40", className)}
      variant={saved ? "secondary" : "primary"}
      aria-pressed={saved}
      onClick={() => toggleFavorite(toFavoriteMovie(movie))}
    >
      <Heart
        aria-hidden="true"
        className={cn("size-4", saved && "fill-current text-rose-600")}
      />
      {saved ? "Remove favorite" : "Add to favorites"}
    </Button>
  );
}
