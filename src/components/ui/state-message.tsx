import type { LucideIcon } from "lucide-react";
import { AlertCircle, Clapperboard } from "lucide-react";

import { Button } from "./button";

interface StateMessageProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
}

export function StateMessage({
  title,
  description,
  icon: Icon = Clapperboard,
  actionLabel,
  onAction,
  compact = false,
}: StateMessageProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 text-center ${
        compact ? "min-h-48 py-8" : "min-h-80 py-12"
      }`}
    >
      <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-white text-blue-600 shadow-sm">
        <Icon aria-hidden="true" className="size-6" />
      </div>
      <h2 className="text-lg font-bold text-slate-950">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
        {description}
      </p>
      {actionLabel && onAction ? (
        <Button className="mt-5" variant="secondary" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

export function ErrorState(props: Omit<StateMessageProps, "icon">) {
  return <StateMessage icon={AlertCircle} {...props} />;
}

export function EmptyState(props: Omit<StateMessageProps, "icon">) {
  return <StateMessage {...props} />;
}
