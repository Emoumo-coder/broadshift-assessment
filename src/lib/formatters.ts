import { TMDB_IMAGE_URL } from "./constants";

export function getImageUrl(
  path: string | null | undefined,
  size: "w342" | "w500" | "w780" | "original" = "w500",
): string | null {
  return path ? `${TMDB_IMAGE_URL}/${size}${path}` : null;
}

export function getReleaseYear(date?: string): string {
  return date?.slice(0, 4) || "TBA";
}

export function formatDate(date?: string): string {
  if (!date) return "Not announced";

  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "Not announced";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

export function formatRuntime(minutes?: number | null): string {
  if (!minutes) return "Not available";

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (!hours) return `${remainingMinutes}m`;
  return `${hours}h ${remainingMinutes}m`;
}

export function formatMoney(amount?: number): string {
  if (!amount) return "Not available";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRating(rating?: number): string {
  return typeof rating === "number" ? rating.toFixed(1) : "N/A";
}

export function formatLanguage(code?: string): string {
  if (!code) return "Not available";

  try {
    return new Intl.DisplayNames(["en"], { type: "language" }).of(code) ?? code;
  } catch {
    return code.toUpperCase();
  }
}
