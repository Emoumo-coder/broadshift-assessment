import { Star } from "lucide-react";

import { formatRating } from "../../../lib/formatters";

interface RatingBadgeProps {
  rating: number;
  className?: string;
}

export function RatingBadge({ rating, className = "" }: RatingBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-lg bg-slate-950/90 px-2 py-1 text-xs font-bold text-white shadow-sm backdrop-blur ${className}`}
      aria-label={`Rated ${formatRating(rating)} out of 10`}
    >
      <Star aria-hidden="true" className="size-3 fill-amber-400 text-amber-400" />
      {formatRating(rating)}
    </span>
  );
}
