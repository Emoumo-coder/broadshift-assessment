import { Search, SlidersHorizontal } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function GlobalSearch() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const [query, setQuery] = useState(
    location.pathname === "/search" ? params.get("q") ?? "" : "",
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextParams = new URLSearchParams();
    if (query.trim()) nextParams.set("q", query.trim());
    navigate(`/search${nextParams.size ? `?${nextParams}` : ""}`);
  }

  return (
    <form
      className="flex min-w-0 flex-1 items-center gap-3"
      role="search"
      onSubmit={handleSubmit}
    >
      <label className="relative min-w-0 flex-1">
        <span className="sr-only">Search movies</span>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-slate-500"
        />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search movies..."
          className="pl-11"
        />
      </label>
      <Button type="submit" className="hidden sm:inline-flex">
        <SlidersHorizontal aria-hidden="true" className="size-4" />
        Browse
      </Button>
    </form>
  );
}
