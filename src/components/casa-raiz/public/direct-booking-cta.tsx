import Link from "next/link";

import { Icon } from "@/components/casa-raiz/ui/icon";
import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";

export function DirectBookingCTA() {
  const { directBooking, primaryAction } = casaRaizPublicContent;

  return (
    <section aria-labelledby="cr-booking-title" className="cr-direct-booking">
      <div className="cr-direct-booking__header">
        <div>
          <SectionLabel index={directBooking.index}>{directBooking.label}</SectionLabel>
          <h2 id="cr-booking-title">{directBooking.title}</h2>
        </div>
        <p>{directBooking.description}</p>
      </div>

      <div className="cr-direct-booking__widget" data-classification="demo">
        {directBooking.fields.map((field) => (
          <div key={field.label}>
            <span>{field.label}</span>
            <strong>{field.value}</strong>
          </div>
        ))}
        <Link href={primaryAction.href}>
          <span>{directBooking.actionLabel}</span>
          <Icon name="arrow-right" size={16} />
        </Link>
      </div>

      <ol className="cr-direct-booking__steps">
        {directBooking.steps.map((step) => (
          <li key={step.index}>
            <p>
              <span>{step.index}</span>
              <strong>{step.title}</strong>
            </p>
            <span>{step.description}</span>
          </li>
        ))}
      </ol>

      <aside className="cr-mobile-stay-bar">
        <Link href={primaryAction.href}>
          <span>{primaryAction.label}</span>
          <Icon name="arrow-right" size={15} />
        </Link>
      </aside>
    </section>
  );
}
