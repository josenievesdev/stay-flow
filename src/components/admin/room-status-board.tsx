import { StatusBadge } from "@/components/ui/status-badge";
import type { AdminDashboardContent, StatusTone } from "@/types/content";

const roomToneStyles: Record<StatusTone, { border: string; dot: string }> = {
  accent: { border: "border-l-accent", dot: "bg-accent" },
  danger: { border: "border-l-danger", dot: "bg-danger" },
  neutral: { border: "border-l-muted", dot: "bg-muted" },
  success: { border: "border-l-success", dot: "bg-success" },
  warning: { border: "border-l-sand", dot: "bg-sand" },
};

interface RoomStatusBoardProps {
  readonly content: AdminDashboardContent["rooms"];
}

export function RoomStatusBoard({ content }: RoomStatusBoardProps) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-4 sm:p-5" id="habitaciones">
      <div className="flex flex-col gap-4 border-b border-border pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold">{content.title}</h2>
          <p className="mt-1 text-xs text-muted">{content.subtitle}</p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {content.legend.map((item) => (
            <li key={item.label}>
              <StatusBadge tone={item.tone}>
                {item.count} {item.label}
              </StatusBadge>
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-3 2xl:grid-cols-6">
        {content.entries.map((room) => (
          <li
            className={`min-w-0 rounded-xl border border-border border-l-4 bg-background p-3.5 ${roomToneStyles[room.tone].border}`}
            key={room.id}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-display text-2xl font-semibold">{room.name}</p>
                <p className="mt-0.5 truncate text-[0.65rem] text-muted">{room.type}</p>
              </div>
              <span
                aria-hidden="true"
                className={`size-2.5 shrink-0 rounded-full ${roomToneStyles[room.tone].dot}`}
              />
            </div>
            <p className="mt-4 text-xs font-bold">{room.status}</p>
            <p className="mt-1 truncate text-[0.65rem] text-muted">{room.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
