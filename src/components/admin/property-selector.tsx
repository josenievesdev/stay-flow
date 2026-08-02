import { Icon } from "@/components/ui/icon";
import type { AdminDashboardContent } from "@/types/content";

interface PropertySelectorProps {
  readonly properties: AdminDashboardContent["properties"];
  readonly selectedPropertyId: string;
}

export function PropertySelector({
  properties,
  selectedPropertyId,
}: PropertySelectorProps) {
  const selectedProperty = properties.find(
    (property) => property.id === selectedPropertyId,
  );

  return (
    <div className="relative min-w-0 sm:min-w-64">
      <label
        className="mb-1 block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-muted"
        htmlFor="property-selector"
      >
        Sede activa
      </label>
      <div className="relative">
        <select
          className="min-h-12 w-full appearance-none rounded-xl border border-border bg-surface py-2 pl-3.5 pr-10 text-sm font-bold text-foreground outline-none transition hover:border-primary/45"
          defaultValue={selectedPropertyId}
          id="property-selector"
        >
          {properties.map((property) => (
            <option key={property.id} value={property.id}>
              {property.name}
            </option>
          ))}
        </select>
        <Icon
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
          name="chevron-down"
          size={16}
        />
      </div>
      {selectedProperty ? (
        <p className="mt-1 truncate text-[0.62rem] text-muted">
          {selectedProperty.location}
        </p>
      ) : null}
    </div>
  );
}
