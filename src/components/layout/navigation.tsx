import {
  CalendarDays,
  Flame,
  Heart,
  Home,
  Search,
  Star,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

import { cn } from "../../lib/cn";

const primaryItems: Array<{
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}> = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/search", label: "Browse", icon: Search },
  { to: "/favorites", label: "Favorites", icon: Heart },
];

const discoveryItems: Array<{
  to: string;
  label: string;
  icon: LucideIcon;
}> = [
  { to: "/#popular", label: "Popular", icon: Flame },
  { to: "/#top-rated", label: "Top rated", icon: Star },
  { to: "/#upcoming", label: "Upcoming", icon: CalendarDays },
];

function NavigationLink({
  to,
  label,
  icon: Icon,
  mobile = false,
  end,
}: {
  to: string;
  label: string;
  icon: LucideIcon;
  mobile?: boolean;
  end?: boolean;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-xl text-sm font-medium transition outline-none focus-visible:ring-3 focus-visible:ring-blue-200",
          mobile ? "min-w-fit px-3 py-2.5" : "px-4 py-3",
          isActive && !to.includes("#")
            ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
        )
      }
    >
      <Icon aria-hidden="true" className="size-4.5 shrink-0" />
      <span>{label}</span>
    </NavLink>
  );
}

export function Navigation({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav
      aria-label="Main navigation"
      className={mobile ? "flex gap-1 overflow-x-auto pb-1" : "flex flex-col gap-1.5"}
    >
      {primaryItems.map((item) => (
        <NavigationLink key={item.to} {...item} mobile={mobile} />
      ))}
      {!mobile ? (
        <>
          <p className="mb-1 mt-6 px-4 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Discover
          </p>
          {discoveryItems.map((item) => (
            <NavigationLink key={item.to} {...item} />
          ))}
        </>
      ) : null}
    </nav>
  );
}
