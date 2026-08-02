import { Icon } from "@/components/ui/icon";
import type { AdminDashboardContent } from "@/types/content";

type Metric = AdminDashboardContent["metrics"][number];

const toneStyles: Record<Metric["tone"], string> = {
  accent: "bg-accent/10 text-accent",
  primary: "bg-primary/10 text-primary",
  sand: "bg-sand/45 text-primary-strong",
  success: "bg-success/10 text-success",
};

interface DashboardMetricProps {
  readonly metric: Metric;
}

export function DashboardMetric({ metric }: DashboardMetricProps) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-muted">{metric.label}</p>
          <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em]">
            {metric.value}
          </p>
        </div>
        <span className={`grid size-11 place-items-center rounded-xl ${toneStyles[metric.tone]}`}>
          <Icon name={metric.icon} size={20} />
        </span>
      </div>
      <p className="mt-4 border-t border-border pt-3 text-[0.68rem] leading-5 text-muted">
        {metric.detail}
      </p>
    </article>
  );
}
