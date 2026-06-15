export interface MovieSummary {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
  adult: boolean;
  original_language: string;
}

export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface GenreResponse {
  genres: Genre[];
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

export interface ReleaseDateEntry {
  certification: string;
  iso_639_1: string;
  note: string;
  release_date: string;
  type: number;
}

export interface ReleaseDateResult {
  iso_3166_1: string;
  release_dates: ReleaseDateEntry[];
}

export interface MovieDetails {
  id: number;
  title: string;
  tagline: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  runtime: number | null;
  genres: Genre[];
  budget: number;
  revenue: number;
  original_language: string;
  status: string;
  production_companies: ProductionCompany[];
  imdb_id: string | null;
  similar: PaginatedResponse<MovieSummary>;
  recommendations: PaginatedResponse<MovieSummary>;
  release_dates: {
    results: ReleaseDateResult[];
  };
}

export type MovieListType =
  | "now_playing"
  | "popular"
  | "top_rated"
  | "upcoming";

export interface MovieSearchFilters {
  query: string;
  genre: string;
  year: string;
  rating: string;
  sort: string;
  page: number;
}

export interface MovieSearchResult extends PaginatedResponse<MovieSummary> {
  isClientFiltered: boolean;
  sourceTotalResults: number;
}

export interface FavoriteMovie {
  id: number;
  title: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate: string;
  rating: number;
  overview: string;
  savedAt: string;
}
