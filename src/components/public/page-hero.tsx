interface PageHeroProps {
  readonly description: string;
  readonly label: string;
  readonly title: string;
}

export function PageHero({ description, label, title }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary-strong text-surface">
      <div className="content-shell pb-16 pt-36 sm:pb-20 sm:pt-44 lg:grid lg:min-h-[34rem] lg:grid-cols-12 lg:items-end lg:pb-24">
        <div className="lg:col-span-8">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-sand">{label}</p>
          <h1 className="mt-5 max-w-[15ch] font-display text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.95] tracking-[-0.035em] text-balance">
            {title}
          </h1>
        </div>
        <p className="mt-8 max-w-xl text-base leading-7 text-surface/76 lg:col-span-4 lg:mt-0 lg:pb-2">
          {description}
        </p>
      </div>
      <div aria-hidden="true" className="absolute -bottom-20 -right-16 size-64 rounded-full border border-surface/12 sm:size-96" />
    </section>
  );
}
