import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select } from "../components/ui/select";
import { EmptyState, ErrorState } from "../components/ui/state-message";
import { MovieGrid } from "../features/movies/components/movie-grid";
import { MovieGridSkeleton } from "../features/movies/components/movie-card-skeleton";
import { summaryToCard } from "../features/movies/mappers";
import { useGenres, useMovies } from "../features/movies/queries";
import { useDebouncedValue } from "../hooks/use-debounced-value";
import { getErrorMessage } from "../lib/axios";
import { MOVIE_SORT_OPTIONS } from "../lib/constants";

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 80 }, (_, index) => currentYear + 2 - index);

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [queryInput, setQueryInput] = useState(urlQuery);
  const debouncedQuery = useDebouncedValue(queryInput.trim());
  const genresQuery = useGenres();

  const filters = useMemo(
    () => ({
      query: urlQuery,
      genre: searchParams.get("genre") ?? "",
      year: searchParams.get("year") ?? "",
      rating: searchParams.get("rating") ?? "",
      sort: searchParams.get("sort") ?? "popularity.desc",
      page: Math.max(1, Number(searchParams.get("page")) || 1),
    }),
    [searchParams, urlQuery],
  );

  const moviesQuery = useMovies(filters);

  useEffect(() => {
    if (debouncedQuery === urlQuery) return;
    const nextParams = new URLSearchParams(searchParams);
    if (debouncedQuery) nextParams.set("q", debouncedQuery);
    else nextParams.delete("q");
    nextParams.delete("page");
    setSearchParams(nextParams, { replace: true });
  }, [debouncedQuery, searchParams, setSearchParams, urlQuery]);

  function updateParam(name: string, value: string) {
    const nextParams = new URLSearchParams(searchParams);
    if (value) nextParams.set(name, value);
    else nextParams.delete(name);
    nextParams.delete("page");
    setSearchParams(nextParams);
  }

  function clearFilters() {
    const nextParams = new URLSearchParams();
    if (urlQuery) nextParams.set("q", urlQuery);
    setSearchParams(nextParams);
  }

  function changePage(page: number) {
    const nextParams = new URLSearchParams(searchParams);
    if (page > 1) nextParams.set("page", String(page));
    else nextParams.delete("page");
    setSearchParams(nextParams);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const hasFilters =
    filters.genre ||
    filters.year ||
    filters.rating ||
    filters.sort !== "popularity.desc";
  const title = urlQuery ? `Results for “${urlQuery}”` : "Explore movies";
  const resultCount = moviesQuery.data?.isClientFiltered
    ? moviesQuery.data.results.length
    : moviesQuery.data?.total_results;

  return (
    <>
      <Card className="mb-8 p-4 sm:p-5">
        <label className="relative block">
          <span className="sr-only">Search by movie title</span>
          <Search
            aria-hidden="true"
            className="absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-slate-500"
          />
          <Input
            value={queryInput}
            onChange={(event) => setQueryInput(event.target.value)}
            className="pr-11 pl-11"
            placeholder="Search by movie title"
          />
          {queryInput ? (
            <button
              type="button"
              onClick={() => setQueryInput("")}
              className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              aria-label="Clear search"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          ) : null}
        </label>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <label>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">
              Genre
            </span>
            <Select
              value={filters.genre}
              onChange={(event) => updateParam("genre", event.target.value)}
            >
              <option value="">All genres</option>
              {genresQuery.data?.genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </Select>
          </label>

          <label>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">
              Release year
            </span>
            <Select
              value={filters.year}
              onChange={(event) => updateParam("year", event.target.value)}
            >
              <option value="">All years</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </Select>
          </label>

          <label>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">
              Minimum rating
            </span>
            <Select
              value={filters.rating}
              onChange={(event) => updateParam("rating", event.target.value)}
            >
              <option value="">Any rating</option>
              <option value="6">6 and above</option>
              <option value="7">7 and above</option>
              <option value="8">8 and above</option>
            </Select>
          </label>

          <label>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">
              Sort by
            </span>
            <Select
              value={filters.sort}
              onChange={(event) => updateParam("sort", event.target.value)}
            >
              {MOVIE_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </label>

          <div className="flex items-end">
            <Button
              variant="ghost"
              className="w-full"
              disabled={!hasFilters}
              onClick={clearFilters}
            >
              Clear filters
            </Button>
          </div>
        </div>
      </Card>

      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-blue-700">Browse</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {title}
          </h1>
        </div>
        {typeof resultCount === "number" ? (
          <p className="text-sm text-slate-500">
            {moviesQuery.data?.isClientFiltered
              ? `${resultCount} matches on this page`
              : `${resultCount.toLocaleString()} results`}
          </p>
        ) : null}
      </header>

      {moviesQuery.isLoading ? (
        <MovieGridSkeleton />
      ) : moviesQuery.error ? (
        <ErrorState
          title="Movies could not be loaded"
          description={getErrorMessage(moviesQuery.error)}
          actionLabel="Try again"
          onAction={() => void moviesQuery.refetch()}
        />
      ) : moviesQuery.data?.results.length ? (
        <>
          <MovieGrid movies={moviesQuery.data.results.map(summaryToCard)} />
          <nav
            aria-label="Search results pages"
            className="mt-10 flex items-center justify-center gap-3"
          >
            <Button
              variant="secondary"
              disabled={filters.page <= 1}
              onClick={() => changePage(filters.page - 1)}
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
              Previous
            </Button>
            <span className="px-2 text-sm font-medium text-slate-600">
              Page {filters.page} of{" "}
              {Math.min(moviesQuery.data.total_pages, 500)}
            </span>
            <Button
              variant="secondary"
              disabled={
                filters.page >= Math.min(moviesQuery.data.total_pages, 500)
              }
              onClick={() => changePage(filters.page + 1)}
            >
              Next
              <ChevronRight aria-hidden="true" className="size-4" />
            </Button>
          </nav>
        </>
      ) : (
        <EmptyState
          title="No movies match"
          description="Try a different title or remove one of the filters."
          actionLabel={hasFilters ? "Clear filters" : undefined}
          onAction={hasFilters ? clearFilters : undefined}
        />
      )}
    </>
  );
}
