import { AmenitiesGrid } from "@/components/public/amenities-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import type { PropertyContent } from "@/types/public";

interface AmenitiesSectionProps {
  readonly amenities: PropertyContent["amenities"];
  readonly section: PropertyContent["amenitiesSection"];
}

export function AmenitiesSection({ amenities, section }: AmenitiesSectionProps) {
  return (
    <section className="section-space">
      <div className="content-shell">
        <SectionHeading
          description={section.description}
          eyebrow={section.label}
          title={section.title}
        />
        <div className="mt-10">
          <AmenitiesGrid amenities={amenities} />
        </div>
      </div>
    </section>
  );
}
