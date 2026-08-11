import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CasaRaizPublicShell } from "@/components/casa-raiz/public/public-shell";
import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { PropertyStatus } from "@/components/casa-raiz/ui/status";
import { PropertyNumber, SectionLabel } from "@/components/casa-raiz/ui/typography";
import {
  casaRaizProperties,
  getCasaRaizPropertyBySlug,
} from "@/mocks/casa-raiz/properties";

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

export default async function CasaRaizPropertyPage({ params }: PageProps<"/casas/[slug]">) {
  const { slug } = await params;
  const property = getCasaRaizPropertyBySlug(slug);

  if (!property) notFound();

  return (
    <CasaRaizPublicShell>
      <main className="cr-placeholder-page" id="main-content">
        <div className="cr-placeholder-page__inner">
          <PropertyNumber number={property.registryNumber} size="large" />
          <SectionLabel>Ficha de la casa · Fase 2</SectionLabel>
          <div className="cr-placeholder-page__title-row">
            <h1>{property.publicName}</h1>
            <PropertyStatus status={property.status} />
          </div>
          <p>{property.summary}</p>
          <p className="cr-placeholder-page__notice">
            La ficha completa, el inventario y los servicios no forman parte de esta fase. No se
            publican datos aún no confirmados.
          </p>
          <div className="cr-placeholder-page__actions">
            <ButtonLink href="/" variant="secondary">
              Volver al registro
            </ButtonLink>
            <ButtonLink href="/solicitar-estancia" variant="primary">
              Solicitar estancia
            </ButtonLink>
          </div>
        </div>
      </main>
    </CasaRaizPublicShell>
  );
}
