import type { UmbralHomeContent } from "@/types/public";

interface UmbralCollectionIntroProps {
  readonly content: UmbralHomeContent["introduction"];
}

export function UmbralCollectionIntro({ content }: UmbralCollectionIntroProps) {
  return (
    <section className="umbral-introduction">
      <div className="umbral-content-width">
        <p data-umbral-reveal="up">{content.label}</p>
        <h2 data-umbral-reveal="up" data-reveal-delay="120">
          {content.statement}
        </h2>
        <dl data-umbral-reveal="up" data-reveal-delay="240">
          {content.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
