import { ImageOff } from "lucide-react";
import { useState } from "react";

import { cn } from "../../../lib/cn";
import { getImageUrl } from "../../../lib/formatters";

interface PosterImageProps {
  path: string | null;
  alt: string;
  className?: string;
  size?: "w342" | "w500" | "w780";
  loading?: "eager" | "lazy";
}

export function PosterImage({
  path,
  alt,
  className,
  size = "w500",
  loading = "lazy",
}: PosterImageProps) {
  const [hasError, setHasError] = useState(false);
  const imageUrl = getImageUrl(path, size);

  if (!imageUrl || hasError) {
    return (
      <div
        className={cn(
          "flex aspect-[2/3] items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400",
          className,
        )}
        role="img"
        aria-label={`${alt} poster is unavailable`}
      >
        <ImageOff aria-hidden="true" className="size-9" />
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      loading={loading}
      className={cn("aspect-[2/3] object-cover", className)}
      onError={() => setHasError(true)}
    />
  );
}
