import { Icon } from "@/components/ui/icon";
import { StatusBadge } from "@/components/ui/status-badge";
import type { MovementEntry } from "@/types/content";

interface MovementListProps {
  readonly actionLabel: string;
  readonly entries: readonly MovementEntry[];
  readonly icon: "arrivals" | "departures";
  readonly title: string;
}

export function MovementList({
  actionLabel,
  entries,
  icon,
  title,
}: MovementListProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-4 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-primary/8 text-primary">
            <Icon name={icon === "arrivals" ? "door" : "departures"} size={17} />
          </span>
          <h2 className="font-display text-xl font-semibold">{title}</h2>
        </div>
        <a className="text-xs font-bold text-primary hover:text-accent" href="#calendario">
          {actionLabel}
        </a>
      </div>
      <ul className="divide-y divide-border">
        {entries.map((entry) => (
          <li className="grid grid-cols-[1fr_auto] gap-3 px-4 py-4 sm:px-5" key={entry.id}>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{entry.guest}</p>
              <p className="mt-1 truncate text-xs text-muted">{entry.room}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold">{entry.time}</p>
              <StatusBadge className="mt-1.5" tone={entry.tone}>
                {entry.status}
              </StatusBadge>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
