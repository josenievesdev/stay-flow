import { Icon } from "@/components/ui/icon";
import type { PropertyContent } from "@/types/public";

interface AmenitiesGridProps {
  readonly amenities: PropertyContent["amenities"];
}

export function AmenitiesGrid({ amenities }: AmenitiesGridProps) {
  return (
    <ul className="grid border-y border-border md:grid-cols-2">
      {amenities.map((amenity, index) => (
        <li
          className="grid min-h-40 grid-cols-[auto_1fr] gap-5 border-b border-border py-6 last:border-b-0 md:px-7 md:odd:border-r md:[&:nth-last-child(-n+2)]:border-b-0"
          key={amenity.id}
        >
          <div className="flex flex-col items-center justify-between gap-4">
            <span className="grid size-11 place-items-center rounded-full bg-primary/8 text-primary">
              <Icon name={amenity.icon} size={21} />
            </span>
            <span className="font-display text-sm text-muted/60">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">{amenity.name}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{amenity.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
