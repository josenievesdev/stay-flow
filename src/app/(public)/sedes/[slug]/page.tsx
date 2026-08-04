import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { InquirySection } from "@/components/booking/inquiry-section";
import { AmenitiesSection } from "@/components/public/amenities-section";
import { EditorialGallery } from "@/components/public/editorial-gallery";
import { ExperienceSection } from "@/components/public/experience-section";
import { PropertyHero } from "@/components/public/hero";
import { LocationSection } from "@/components/public/location-section";
import { PropertyIntroduction } from "@/components/public/property-introduction";
import { RoomsShowcase } from "@/components/public/rooms-showcase";
import { bookingContent } from "@/mocks/booking";
import { companyContent } from "@/mocks/company";
import { contactContent } from "@/mocks/contact";
import {
  getPropertyBySlug,
  properties,
  propertyOptions,
} from "@/mocks/properties";

interface PropertyPageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return { title: "Sede no encontrada" };
  }

  return {
    title: property.name,
    description: property.summary,
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return (
    <main id="main-content">
      <PropertyHero
        bookingLabel="Consultar esta sede"
        photographyNotice={companyContent.photographyNotice}
        property={property}
      />
      <PropertyIntroduction content={property.introduction} />
      <RoomsShowcase
        pricing={property.pricing}
        propertySlug={property.slug}
        rooms={property.rooms}
        section={property.roomsSection}
      />
      {property.amenities.length > 0 ? (
        <AmenitiesSection
          amenities={property.amenities}
          section={property.amenitiesSection}
        />
      ) : null}
      <ExperienceSection content={property.experience} propertySlug={property.slug} />
      <EditorialGallery content={property.gallery} />
      <LocationSection content={property.location} />
      <InquirySection
        content={bookingContent.form}
        defaults={{ property: property.slug }}
        idPrefix="property"
        privacyHref={contactContent.privacyHref}
        properties={propertyOptions}
        whatsapp={contactContent.whatsapp}
      />
    </main>
  );
}
