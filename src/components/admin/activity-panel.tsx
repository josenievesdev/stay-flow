import { Icon } from "@/components/ui/icon";
import type { AdminDashboardContent } from "@/types/content";

interface ActivityPanelProps {
  readonly content: AdminDashboardContent["activity"];
}

export function ActivityPanel({ content }: ActivityPanelProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <h2 className="font-display text-2xl font-semibold">{content.title}</h2>
      </div>
      <ol className="divide-y divide-border">
        {content.entries.map((entry) => (
          <li className="flex gap-3 px-4 py-3.5 sm:px-5" key={entry.id}>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/8 text-primary">
              <Icon name={entry.icon} size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold">{entry.title}</p>
              <p className="mt-1 truncate text-[0.68rem] text-muted">{entry.detail}</p>
            </div>
            <time className="shrink-0 text-[0.62rem] text-muted">{entry.time}</time>
          </li>
        ))}
      </ol>
    </section>
  );
}
