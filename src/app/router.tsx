import { Route, Routes } from "react-router-dom";

import { AppShell } from "../components/layout/app-shell";
import { EnvironmentNotice } from "../components/layout/environment-notice";
import { env } from "../lib/env";
import { FavoritesPage } from "../pages/favorites-page";
import { HomePage } from "../pages/home-page";
import { MovieDetailsPage } from "../pages/movie-details-page";
import { NotFoundPage } from "../pages/not-found-page";
import { SearchPage } from "../pages/search-page";

export function AppRouter() {
  if (!env.hasTmdbApiKey) {
    return <EnvironmentNotice />;
  }

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="movies/:movieId" element={<MovieDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
