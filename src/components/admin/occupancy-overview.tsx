import type { AdminDashboardContent } from "@/types/content";

interface OccupancyOverviewProps {
  readonly content: AdminDashboardContent["occupancy"];
}

export function OccupancyOverview({ content }: OccupancyOverviewProps) {
  return (
    <section className="rounded-2xl border border-border bg-primary-strong p-5 text-surface sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-sand">
            {content.title}
          </p>
          <p className="mt-2 text-xs text-surface/55">{content.comparison}</p>
        </div>
        <span className="size-2.5 rounded-full bg-success ring-4 ring-success/15" />
      </div>
      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div
          aria-label={`${content.rate}% de ocupación`}
          className="occupancy-ring grid size-36 shrink-0 place-items-center rounded-full"
          role="img"
        >
          <div className="grid size-28 place-items-center rounded-full bg-primary-strong text-center">
            <div>
              <span className="block font-display text-4xl font-semibold">{content.rate}%</span>
              <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.13em] text-surface/55">
                Ocupación
              </span>
            </div>
          </div>
        </div>
        <dl className="w-full space-y-3 sm:max-w-44">
          <div className="rounded-xl bg-surface/8 p-3">
            <dt className="text-[0.62rem] uppercase tracking-[0.13em] text-surface/50">
              {content.occupiedLabel}
            </dt>
            <dd className="mt-1 text-sm font-bold">{content.occupiedValue}</dd>
          </div>
          <div className="rounded-xl bg-surface/8 p-3">
            <dt className="text-[0.62rem] uppercase tracking-[0.13em] text-surface/50">
              {content.availableLabel}
            </dt>
            <dd className="mt-1 text-sm font-bold">{content.availableValue}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
