import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import type { LocalExperienceContent } from "@/types/public";

interface LocalExperienceSectionProps {
  readonly content: LocalExperienceContent;
}

export function LocalExperienceSection({ content }: LocalExperienceSectionProps) {
  return (
    <section aria-label="Experiencias locales" className="local-experience" id="experiencias">
      <div className="local-experience-inner">
        <div className="local-experience-image">
          <Image
            alt={content.image.alt}
            fill
            sizes="(max-width: 1023px) calc(100vw - 2.5rem), 50vw"
            src={content.image.src}
          />
          <div aria-hidden="true" className="local-experience-scrim" />
          <div className="local-experience-mobile-copy">
            <h2>Experiencias locales</h2>
            <p>{content.description}</p>
          </div>
        </div>

        <div className="local-experience-copy">
          <p>{content.label}</p>
          <h2>{content.title}</h2>
          <p>{content.description}</p>
          <Link href="/sedes/casa-raiz-centro#experiencia">
            {content.linkLabel}
            <Icon name="arrow-right" size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
