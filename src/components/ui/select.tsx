import type { SelectHTMLAttributes } from "react";

import { cn } from "../../lib/cn";

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-3 focus:ring-blue-100",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
