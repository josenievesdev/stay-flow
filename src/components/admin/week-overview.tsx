import { Icon } from "@/components/ui/icon";
import type { AdminDashboardContent } from "@/types/content";

interface WeekOverviewProps {
  readonly content: AdminDashboardContent["week"];
}

export function WeekOverview({ content }: WeekOverviewProps) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-4 sm:p-5" id="calendario">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold">{content.title}</h2>
          <p className="mt-1 text-xs text-muted">{content.range}</p>
        </div>
        <Icon className="text-primary" name="calendar" size={21} />
      </div>
      <ul className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
        {content.days.map((day) => (
          <li
            className={`rounded-xl border p-2.5 text-center ${
              day.isToday
                ? "border-primary bg-primary text-surface"
                : "border-border bg-background text-foreground"
            }`}
            key={day.date}
          >
            <p className={`text-[0.58rem] font-bold uppercase tracking-[0.1em] ${day.isToday ? "text-surface/60" : "text-muted"}`}>
              {day.day}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold">{day.date}</p>
            <div className={`mt-3 space-y-1 border-t pt-2 text-[0.58rem] ${day.isToday ? "border-surface/20 text-surface/72" : "border-border text-muted"}`}>
              <p>+{day.arrivals} llegan</p>
              <p>−{day.departures} salen</p>
              <p className="font-bold">{day.occupancy}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
