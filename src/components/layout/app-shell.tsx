import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { Brand } from "./brand";
import { GlobalSearch } from "./global-search";
import { Navigation } from "./navigation";
import { TmdbAttribution } from "./tmdb-attribution";

export function AppShell() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 });
      return;
    }

    window.requestAnimationFrame(() => {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [location.hash, location.pathname]);

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-950">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-slate-200 bg-white px-5 py-7 lg:block">
        <Brand />
        <div className="mt-10">
          <Navigation />
        </div>
        <div className="absolute bottom-7 left-5 right-5 rounded-2xl bg-blue-50 p-4">
          <p className="text-sm font-semibold text-blue-950">Your movie list</p>
          <p className="mt-1 text-xs leading-5 text-blue-800/75">
            Save movies you want to revisit from any details page.
          </p>
        </div>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-20 border-b border-slate-200/90 bg-[#f7f9fc]/90 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1500px] items-center gap-4">
            <div className="lg:hidden">
              <Brand />
            </div>
            <GlobalSearch key={`${location.pathname}-${location.search}`} />
          </div>
          <div className="mx-auto mt-3 max-w-[1500px] lg:hidden">
            <Navigation mobile />
          </div>
        </header>

        <main className="mx-auto min-h-[calc(100vh-5rem)] max-w-[1500px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
          <Outlet />
          <TmdbAttribution />
        </main>
      </div>
    </div>
  );
}
