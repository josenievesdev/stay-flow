import type { Metadata } from "next";

import { BookingDialog } from "@/components/booking/booking-dialog";
import { bookingContent } from "@/mocks/booking";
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
    <main className="booking-page" id="main-content">
      <h1 className="sr-only">Consultar una estancia</h1>
      <BookingDialog
        closeHref="/"
        content={bookingContent}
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
    </main>
  );
}
