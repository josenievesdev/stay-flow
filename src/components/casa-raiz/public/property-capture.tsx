import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";

export function CasaRaizPropertyCapture() {
  const { propertyCapture } = casaRaizPublicContent;

  return (
    <section aria-labelledby="cr-capture-title" className="cr-property-capture">
      <div className="cr-section-shell cr-property-capture__inner">
        <SectionLabel>{propertyCapture.label}</SectionLabel>
        <div>
          <h2 id="cr-capture-title">{propertyCapture.title}</h2>
          <p>{propertyCapture.description}</p>
        </div>
        <ButtonLink href={propertyCapture.href} variant="secondary">
          {propertyCapture.actionLabel}
        </ButtonLink>
      </div>
    </section>
  );
}
