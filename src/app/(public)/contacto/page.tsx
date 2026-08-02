import type { Metadata } from "next";

import { InquirySection } from "@/components/booking/inquiry-section";
import { ContactChannels } from "@/components/public/contact-channels";
import { PageHero } from "@/components/public/page-hero";
import { bookingContent } from "@/mocks/booking";
import { contactContent } from "@/mocks/contact";
import { propertyOptions } from "@/mocks/properties";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta directamente con Casa Raíz o envía una consulta provisional de estancia.",
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageHero {...contactContent.hero} />
      <ContactChannels content={contactContent} />
      <InquirySection
        content={bookingContent.form}
        idPrefix="contact"
        privacyHref={contactContent.privacyHref}
        properties={propertyOptions}
        whatsapp={contactContent.whatsapp}
      />
      <section className="bg-background pb-20 sm:pb-24" id="politica-datos">
        <div className="content-shell">
          <div className="max-w-3xl border-t border-border pt-6 text-sm leading-7 text-muted">
            <h2 className="font-display text-2xl text-foreground">Aviso provisional de datos</h2>
            <p className="mt-3">
              En esta fase el formulario no guarda información. La política definitiva,
              responsable del tratamiento, jurisdicción y plazos de conservación están
              pendientes de confirmar con la cliente.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
