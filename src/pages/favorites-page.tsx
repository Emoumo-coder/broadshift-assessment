import { Link } from "react-router-dom";

import { EmptyState } from "../components/ui/state-message";
import { useFavorites } from "../features/favorites/favorites-store";
import { MovieGrid } from "../features/movies/components/movie-grid";
import { favoriteToCard } from "../features/movies/mappers";

export function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <>
      <header className="mb-8">
        <p className="text-sm font-semibold text-blue-700">Your collection</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
          Favorite movies
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          {favorites.length
            ? `${favorites.length} saved ${favorites.length === 1 ? "movie" : "movies"}`
            : "Movies you save will appear here."}
        </p>
      </header>

      {favorites.length ? (
        <MovieGrid movies={favorites.map(favoriteToCard)} />
      ) : (
        <>
          <EmptyState
            title="No favorites yet"
            description="Open a movie to save it here for later."
          />
          <div className="mt-5 flex justify-center">
            <Link
              to="/search"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Browse movies
            </Link>
          </div>
        </>
      )}
    </>
  );
}
