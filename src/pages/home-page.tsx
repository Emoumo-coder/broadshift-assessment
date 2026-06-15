import { MovieSection } from "../features/movies/components/movie-section";
import { useMovieList } from "../features/movies/queries";

const sections = [
  {
    id: "now-playing",
    title: "Now Playing",
    type: "now_playing",
    searchParams: "sort=popularity.desc",
  },
  {
    id: "popular",
    title: "Popular Movies",
    type: "popular",
    searchParams: "sort=popularity.desc",
  },
  {
    id: "top-rated",
    title: "Top Rated",
    type: "top_rated",
    searchParams: "sort=vote_average.desc&rating=7",
  },
  {
    id: "upcoming",
    title: "Upcoming",
    type: "upcoming",
    searchParams: "sort=primary_release_date.desc",
  },
] as const;

export function HomePage() {
  const nowPlaying = useMovieList("now_playing");
  const popular = useMovieList("popular");
  const topRated = useMovieList("top_rated");
  const upcoming = useMovieList("upcoming");
  const queries = { now_playing: nowPlaying, popular, top_rated: topRated, upcoming };

  return (
    <>
      <header className="mb-9">
        <p className="text-sm font-semibold text-blue-700">Movie discovery</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Find your next favorite movie
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Explore what is playing now, audience favorites, acclaimed films, and
          upcoming releases.
        </p>
      </header>

      <div className="space-y-11">
        {sections.map((section) => {
          const query = queries[section.type];
          return (
            <MovieSection
              key={section.id}
              {...section}
              movies={query.data?.results}
              isLoading={query.isLoading}
              error={query.error}
              retry={() => void query.refetch()}
            />
          );
        })}
      </div>
    </>
  );
}
