import { Icon } from "@/components/ui/icon";

interface BrandMarkProps {
  readonly compactOnMobile?: boolean;
  readonly descriptor: string;
  readonly inverse?: boolean;
  readonly name: string;
}

export function BrandMark({
  compactOnMobile = false,
  descriptor,
  inverse = false,
  name,
}: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`grid size-10 place-items-center rounded-full border ${
          inverse ? "border-surface/40 text-surface" : "border-primary/30 text-primary"
        }`}
      >
        <Icon name="sun" size={19} />
      </span>
      <span className="flex flex-col">
        <span
          className={`font-display text-xl font-semibold leading-none tracking-[-0.02em] ${
            inverse ? "text-surface" : "text-foreground"
          }`}
        >
          {name}
        </span>
        <span
          className={`mt-1 text-xs font-bold uppercase tracking-[0.14em] ${
            inverse ? "text-surface/82" : "text-muted"
          } ${compactOnMobile ? "hidden min-[410px]:block" : ""}`}
        >
          {descriptor}
        </span>
      </span>
    </span>
  );
}
