# MovieHub

MovieHub is a responsive movie discovery application built for a frontend
engineering assessment. It uses live data from TMDB and follows the supplied
dashboard mockup with a clean sidebar layout, poster-led browsing, shareable
filters, detailed movie pages, and a lightweight favorites collection.

## Tech Stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4
- React Router
- TanStack Query
- Axios
- Lucide React
- ESLint

## Features

- Home page with Now Playing, Popular, Top Rated, and Upcoming sections
- Debounced movie search
- URL-backed genre, year, rating, sorting, and pagination controls
- Movie details with ratings, overview, genres, runtime, release information,
  financial metadata, production companies, and similar titles
- Favorites stored locally in the browser
- Responsive sidebar and compact mobile navigation
- Reusable movie cards, grids, sections, controls, and state components
- Loading skeletons plus clear error, empty, missing-image, and missing-key states
- Accessible labels, semantic landmarks, visible focus states, and keyboard-safe
  controls

## Getting Started

### Prerequisites

- Node.js 22.12 or newer
- A free [TMDB API key](https://www.themoviedb.org/settings/api)

### Installation

```bash
npm install
cp .env.example .env
```

Add your TMDB v3 API key to `.env`:

```dotenv
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

Start the development server:

```bash
npm run dev
```

Vite prints the local URL in the terminal, usually `http://localhost:5173`.

## Commands

```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build locally
```

## Architecture

The project uses feature-oriented boundaries without adding framework-like
abstractions:

```text
src/
├── app/                 # Router and application providers
├── components/
│   ├── layout/          # Shell, navigation, search, attribution
│   └── ui/              # Reusable interface primitives
├── features/
│   ├── favorites/       # Local persistence and favorite controls
│   └── movies/          # TMDB types, API functions, queries, movie UI
├── hooks/               # Shared React hooks
├── lib/                 # Axios, environment, constants, formatting
├── pages/               # Route-level composition
└── styles/              # Tailwind entry point and global styles
```

TMDB access is isolated in `src/features/movies/api.ts`. Pages consume typed
TanStack Query hooks rather than calling Axios directly. Query keys and stale
times are centralized, and list queries remain independent so one failed
section does not block the rest of the home page.

Favorites use a small external store backed by a versioned `localStorage` key.
Only the movie fields needed to render a useful saved card are persisted.

## Search Behavior

TMDB's Discover endpoint supports rich filters but does not support free-text
movie titles. The app therefore uses a hybrid approach:

- Browsing without a search term uses Discover, with filtering and sorting
  handled by TMDB.
- Searching by title uses Search. Year is sent to TMDB; genre, minimum rating,
  and sort order refine the current result page in the browser.

When current-page refinement is active, the interface labels the count as
"matches on this page" to avoid implying that all TMDB pages were filtered.

## Environment Handling

The application does not start movie requests when `VITE_TMDB_API_KEY` is
missing or still contains the example value. Instead, it shows setup
instructions. Vite exposes `VITE_` variables to browser code, so this key should
be treated as a client credential and restricted according to TMDB guidance.

## Trade-offs

- Favorites are browser-local and do not sync across devices.
- Automated tests are not included in this assessment scope; lint and a strict
  production TypeScript build are the quality gates.
- The search/filter compromise above avoids fetching many pages for every
  keystroke while keeping filter URLs shareable.
- TMDB data availability varies by title, so unavailable metadata is presented
  cleanly rather than replaced with hardcoded values.

## Data Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB.
Movie metadata and images are supplied by
[The Movie Database](https://www.themoviedb.org/).
