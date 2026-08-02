import type { HTMLAttributes } from "react";

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  readonly align?: "center" | "left";
  readonly description?: string;
  readonly eyebrow: string;
  readonly inverse?: boolean;
  readonly title: string;
}

export function SectionHeading({
  align = "left",
  className = "",
  description,
  eyebrow,
  inverse = false,
  title,
  ...props
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto items-center text-center" : "items-start";
  const eyebrowColor = inverse ? "text-sand" : "text-accent";
  const titleColor = inverse ? "text-surface" : "text-foreground";
  const descriptionColor = inverse ? "text-surface/72" : "text-muted";

  return (
    <div className={`flex max-w-2xl flex-col ${alignment} ${className}`} {...props}>
      <p className={`text-xs font-bold uppercase tracking-[0.22em] ${eyebrowColor}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-display text-[clamp(2.1rem,4vw,4rem)] leading-[1.02] tracking-[-0.035em] ${titleColor}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 max-w-xl text-base leading-7 ${descriptionColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
