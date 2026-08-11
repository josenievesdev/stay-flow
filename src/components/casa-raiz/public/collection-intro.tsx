import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { propertyStatusLabels } from "@/components/casa-raiz/ui/status";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import type { PropertyStatus } from "@/types/casa-raiz";

const lifecycle: readonly PropertyStatus[] = [
  "detected",
  "in_study",
  "negotiating",
  "in_renovation",
  "open",
];

export function CasaRaizCollectionIntro() {
  const { introduction } = casaRaizPublicContent;

  return (
    <section aria-labelledby="cr-concept-title" className="cr-concept" id="concepto">
      <div className="cr-section-shell cr-concept__inner">
        <SectionLabel>{introduction.label}</SectionLabel>
        <div className="cr-concept__statement">
          <h2 id="cr-concept-title">{introduction.title}</h2>
          <p>{introduction.description}</p>
        </div>
        <ol aria-label="Ciclo de una propiedad" className="cr-lifecycle">
          {lifecycle.map((status, index) => (
            <li key={status}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{propertyStatusLabels[status]}</strong>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
