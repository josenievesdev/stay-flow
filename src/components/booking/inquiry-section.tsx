import { InquiryForm } from "@/components/booking/inquiry-form";
import type {
  BookingContent,
  ContactContent,
  PropertyOption,
} from "@/types/public";

interface InquirySectionProps {
  readonly content: BookingContent["form"];
  readonly defaults?: {
    readonly checkIn?: string;
    readonly checkOut?: string;
    readonly guests?: string;
    readonly property?: string;
    readonly roomType?: string;
  };
  readonly idPrefix: string;
  readonly privacyHref: string;
  readonly properties: readonly PropertyOption[];
  readonly whatsapp: ContactContent["whatsapp"];
}

export function InquirySection({
  content,
  defaults,
  idPrefix,
  privacyHref,
  properties,
  whatsapp,
}: InquirySectionProps) {
  return (
    <section className="public-section bg-surface" id="consulta">
      <div className="content-shell">
        <div className="mx-auto max-w-5xl">
          <InquiryForm
            content={content}
            defaults={defaults}
            idPrefix={idPrefix}
            privacyHref={privacyHref}
            properties={properties}
            whatsapp={whatsapp}
          />
        </div>
      </div>
    </section>
  );
}
