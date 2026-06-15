export function TmdbAttribution() {
  return (
    <footer className="mt-16 border-t border-slate-200 pt-6 text-xs leading-5 text-slate-500">
      <a
        href="https://www.themoviedb.org/"
        target="_blank"
        rel="noreferrer"
        className="font-bold tracking-wide text-[#01b4e4] hover:text-[#0d8fb3]"
      >
        TMDB
      </a>
      <p className="mt-1">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </footer>
  );
}
