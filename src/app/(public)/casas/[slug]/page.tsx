import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { RoomCard } from "@/components/casa-raiz/public/room-card";
import { PublicShell } from "@/components/casa-raiz/public/public-shell";
import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { PropertyStatus } from "@/components/casa-raiz/ui/status";
import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { casaRaizProperties, getCasaRaizPropertyBySlug } from "@/mocks/casa-raiz/properties";
import { casaRaizRooms } from "@/mocks/casa-raiz/rooms";

export function generateStaticParams() {
  return casaRaizProperties
    .filter((property) => property.publishable)
    .map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/casas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = getCasaRaizPropertyBySlug(slug);

  return {
    title: property?.publicName ?? "Casa no encontrada",
    description: property?.summary,
  };
}

export default async function PropertyPage({ params }: PageProps<"/casas/[slug]">) {
  const { slug } = await params;
  const property = getCasaRaizPropertyBySlug(slug);
  if (!property) notFound();

  const { propertyPage, primaryAction } = casaRaizPublicContent;
  return (
    <PublicShell>
      <main className="cr-property-page" id="main-content" tabIndex={-1}>
        <section aria-label={`Galería DEMO de ${property.publicName}`} className="cr-property-page__mosaic">
          {property.images.map((image, index) => (
            <div className={index === 0 ? "cr-property-page__mosaic-main" : undefined} key={image.id}>
              <Image
                alt={image.alt}
                fill
                sizes={index === 0 ? "70vw" : "30vw"}
                src={image.src}
                style={{ objectPosition: image.objectPosition }}
              />
            </div>
          ))}
        </section>

        <section className="cr-property-page__intro">
          <div>
            <SectionLabel>Casa del Registro · {property.registryNumber}</SectionLabel>
            <h1>{property.publicName}</h1>
            <p>{property.location.label}</p>
          </div>
          <div>
            <PropertyStatus status={property.status} />
            <p>{propertyPage.intro}</p>
            <p className="cr-demo-notice">{propertyPage.demoNotice}</p>
            <ButtonLink href={primaryAction.href} icon="arrow-right">
              {primaryAction.label}
            </ButtonLink>
          </div>
        </section>

        <section aria-labelledby="cr-property-rooms-title" className="cr-property-page__rooms" id="habitaciones">
          <div>
            <SectionLabel>Habitaciones · Demo</SectionLabel>
            <h2 id="cr-property-rooms-title">Dónde dormir</h2>
          </div>
          <ul className="cr-room-grid">
            {casaRaizRooms.map((room) => (
              <li key={room.id}>
                <RoomCard room={room} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </PublicShell>
  );
}
