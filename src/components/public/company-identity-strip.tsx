import type { CompanyContent } from "@/types/public";

interface CompanyIdentityStripProps {
  readonly content: CompanyContent["identity"];
}

export function CompanyIdentityStrip({ content }: CompanyIdentityStripProps) {
  return (
    <section aria-labelledby="company-identity-title" className="bg-background">
      <div className="content-shell grid gap-6 py-10 sm:gap-8 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <h2
          className="max-w-[19ch] font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.03] tracking-[-0.025em] text-balance"
          id="company-identity-title"
        >
          {content.title}
        </h2>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3 sm:gap-6">
          {content.indicators.map((indicator, index) => (
            <li
              className={`flex min-h-10 items-start gap-3 text-sm font-bold leading-6 text-primary-strong ${
                index === 1
                  ? "col-span-2 row-start-2 sm:col-span-1 sm:row-auto"
                  : index === 2
                    ? "col-start-2 row-start-1 sm:col-auto sm:row-auto"
                    : ""
              }`}
              key={indicator.id}
            >
              <span
                aria-hidden="true"
                className={`mt-2 size-2 shrink-0 rounded-full ${
                  index === 0 ? "bg-accent" : "bg-primary"
                }`}
              />
              <span>{indicator.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
