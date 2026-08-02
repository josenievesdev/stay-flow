import { Icon } from "@/components/ui/icon";
import { StatusBadge } from "@/components/ui/status-badge";
import type { AdminDashboardContent } from "@/types/content";

interface PendingRequestsProps {
  readonly content: AdminDashboardContent["requests"];
}

export function PendingRequests({ content }: PendingRequestsProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface" id="solicitudes">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-accent/10 text-accent">
            <Icon name="inbox" size={17} />
          </span>
          <h2 className="font-display text-xl font-semibold">{content.title}</h2>
        </div>
        <a className="text-xs font-bold text-primary hover:text-accent" href="#solicitudes">
          {content.actionLabel}
        </a>
      </div>
      <ul className="divide-y divide-border">
        {content.entries.map((entry) => (
          <li
            className="grid gap-3 px-4 py-3.5 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center sm:px-5"
            key={entry.id}
          >
            <div className="min-w-0">
              <p className="text-sm font-bold">{entry.guest}</p>
              <p className="mt-1 truncate text-xs text-muted">{entry.detail}</p>
            </div>
            <p className="text-[0.68rem] text-muted">{entry.received}</p>
            <StatusBadge className="w-fit" tone={entry.tone}>
              {entry.status}
            </StatusBadge>
          </li>
        ))}
      </ul>
    </section>
  );
}
