import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { buttonStyles } from "@/components/ui/button";
import type { CompanyContent } from "@/types/public";

interface DirectBookingBenefitsProps {
  readonly content: CompanyContent["directBooking"];
}

export function DirectBookingBenefits({ content }: DirectBookingBenefitsProps) {
  return (
    <section className="bg-accent text-surface">
      <div className="content-shell py-20 sm:py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-surface">
              {content.label}
            </p>
            <h2 className="mt-5 max-w-[15ch] font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.98] tracking-[-0.03em] text-balance">
              {content.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-xl text-base leading-7 text-surface">{content.description}</p>
            <Link
              className={buttonStyles({
                className: "mt-7",
                variant: "light",
              })}
              href={content.cta.href}
            >
              {content.cta.label}
              <Icon name="arrow-right" size={17} />
            </Link>
          </div>
        </div>

        <ul className="mt-14 grid border-y border-surface/28 md:grid-cols-3">
          {content.benefits.map((benefit, index) => (
            <li
              className="border-b border-surface/28 py-7 last:border-b-0 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              key={benefit.id}
            >
              <div className="flex items-center justify-between text-surface">
                <Icon name={benefit.icon} size={20} />
                <span className="font-display text-lg">0{index + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-2xl">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-6 text-surface">{benefit.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
