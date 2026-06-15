import { Clapperboard } from "lucide-react";
import { Link } from "react-router-dom";

export function Brand() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-3 rounded-xl text-slate-950 outline-none focus-visible:ring-3 focus-visible:ring-blue-500"
      aria-label="MovieHub home"
    >
      <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-blue-700 to-blue-500 text-white shadow-lg shadow-blue-600/20">
        <Clapperboard aria-hidden="true" className="size-5" />
      </span>
      <span className="text-lg font-extrabold tracking-tight">MovieHub</span>
    </Link>
  );
}
