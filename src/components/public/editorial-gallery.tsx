import Image from "next/image";

import { SectionHeading } from "@/components/ui/section-heading";
import type { PropertyContent } from "@/types/public";

const galleryLayouts = [
  "col-span-2 row-span-2 lg:col-span-7 lg:row-span-2",
  "col-span-1 lg:col-span-5",
  "col-span-1 lg:col-span-5",
  "col-span-1 lg:col-span-5",
  "col-span-1 lg:col-span-7",
] as const;

interface EditorialGalleryProps {
  readonly content: PropertyContent["gallery"];
}

export function EditorialGallery({ content }: EditorialGalleryProps) {
  return (
    <section className="section-space bg-surface" id="galeria">
      <div className="content-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={content.label} title={content.title} />
          {content.description ? (
            <p className="max-w-md text-sm leading-6 text-muted lg:pb-2">
              {content.description}
            </p>
          ) : null}
        </div>
        <div className="mt-10 grid auto-rows-[10rem] grid-cols-2 gap-2.5 sm:auto-rows-[12rem] lg:auto-rows-[13rem] lg:grid-cols-12 lg:gap-4">
          {content.images.map((image, index) => (
            <figure
              className={`relative overflow-hidden rounded-2xl ${galleryLayouts[index] ?? "col-span-1"}`}
              key={image.id}
            >
              <Image
                alt={image.alt}
                className="image-grade object-cover transition-transform duration-700 hover:scale-[1.025]"
                fill
                sizes={
                  index === 0
                    ? "(max-width: 1023px) 100vw, 58vw"
                    : index === 4
                      ? "(max-width: 1023px) 50vw, 58vw"
                      : "(max-width: 1023px) 50vw, 42vw"
                }
                src={image.src}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
