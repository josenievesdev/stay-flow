import type { Metadata } from "next";

import { InquirySection } from "@/components/booking/inquiry-section";
import { DirectBookingBenefits } from "@/components/public/direct-booking-benefits";
import { PageHero } from "@/components/public/page-hero";
import { bookingContent } from "@/mocks/booking";
import { companyContent } from "@/mocks/company";
import { contactContent } from "@/mocks/contact";
import { propertyOptions } from "@/mocks/properties";

export const metadata: Metadata = {
  title: "Consultar una estancia",
  description:
    "Envía una solicitud provisional de estancia y continúa la conversación con Casa Raíz por WhatsApp.",
};

function getQueryValue(value: string | readonly string[] | undefined): string {
  if (typeof value === "string") {
    return value;
  }

  return value?.[0] ?? "";
}

interface BookingPageProps {
  readonly searchParams: Promise<{
    readonly entrada?: string | readonly string[];
    readonly habitacion?: string | readonly string[];
    readonly huespedes?: string | readonly string[];
    readonly salida?: string | readonly string[];
    readonly sede?: string | readonly string[];
  }>;
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const query = await searchParams;

  return (
    <main id="main-content">
      <PageHero {...bookingContent.hero} />
      <InquirySection
        content={bookingContent.form}
        defaults={{
          checkIn: getQueryValue(query.entrada),
          checkOut: getQueryValue(query.salida),
          guests: getQueryValue(query.huespedes),
          property: getQueryValue(query.sede),
          roomType: getQueryValue(query.habitacion),
        }}
        idPrefix="booking"
        privacyHref={contactContent.privacyHref}
        properties={propertyOptions}
        whatsapp={contactContent.whatsapp}
      />
      <DirectBookingBenefits content={companyContent.directBooking} />
    </main>
  );
}
