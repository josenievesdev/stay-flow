import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";

export function CollectionManifesto() {
  const { manifesto } = casaRaizPublicContent;

  return (
    <section aria-labelledby="cr-concept-title" className="cr-manifesto" id="concepto">
      <div className="cr-manifesto__header">
        <SectionLabel index={manifesto.index}>{manifesto.label}</SectionLabel>
        <div>
          <h2 id="cr-concept-title">{manifesto.title}</h2>
          <p>{manifesto.description}</p>
        </div>
      </div>
      <ul className="cr-manifesto__principles">
        {manifesto.principles.map((principle) => (
          <li key={principle.title}>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
