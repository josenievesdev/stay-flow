import { Icon } from "@/components/ui/icon";
import type { HomeContent } from "@/types/public";

interface CollectionStripProps {
  readonly content: HomeContent["collection"];
}

export function CollectionStrip({ content }: CollectionStripProps) {
  return (
    <section aria-labelledby="collection-strip-title" className="collection-strip">
      <div className="collection-strip-inner">
        <h2 id="collection-strip-title">{content.statement}</h2>
        <ul aria-label="Indicadores de la colección">
          {content.indicators.map((indicator) => (
            <li key={indicator.id}>
              <Icon name={indicator.icon} size={17} />
              <span>{indicator.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
