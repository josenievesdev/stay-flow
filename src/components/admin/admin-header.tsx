import { PropertySelector } from "@/components/admin/property-selector";
import { Icon } from "@/components/ui/icon";
import type { AdminDashboardContent } from "@/types/content";

interface AdminHeaderProps {
  readonly content: AdminDashboardContent["header"];
  readonly properties: AdminDashboardContent["properties"];
  readonly selectedPropertyId: string;
}

export function AdminHeader({
  content,
  properties,
  selectedPropertyId,
}: AdminHeaderProps) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="flex flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-accent">
            {content.eyebrow}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            {content.title}
          </h1>
          <p className="mt-1 text-xs text-muted">{content.dateLabel}</p>
        </div>
        <div className="flex min-w-0 items-end gap-2.5 sm:gap-3">
          <PropertySelector
            properties={properties}
            selectedPropertyId={selectedPropertyId}
          />
          <button
            aria-label={content.notificationLabel}
            className="relative mb-[1.1rem] grid size-12 shrink-0 place-items-center rounded-xl border border-border bg-background text-primary transition hover:border-primary/45 hover:bg-primary hover:text-surface"
            type="button"
          >
            <Icon name="message" size={19} />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-accent ring-2 ring-background" />
          </button>
        </div>
      </div>
    </header>
  );
}
