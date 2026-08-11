import type { HTMLAttributes } from "react";

interface SectionLabelProps extends HTMLAttributes<HTMLParagraphElement> {
  readonly index?: string;
}

export function SectionLabel({
  children,
  className = "",
  index,
  ...props
}: SectionLabelProps) {
  return (
    <p className={`cr-section-label ${className}`.trim()} {...props}>
      {index ? <span aria-hidden="true">{index}</span> : null}
      {children}
    </p>
  );
}

interface MetricProps extends HTMLAttributes<HTMLDivElement> {
  readonly label: string;
  readonly value: string;
}

export function Metric({ className = "", label, value, ...props }: MetricProps) {
  return (
    <div className={`cr-metric ${className}`.trim()} {...props}>
      <span className="cr-metric__value">{value}</span>
      <span className="cr-metric__label">{label}</span>
    </div>
  );
}

interface PropertyNumberProps extends HTMLAttributes<HTMLSpanElement> {
  readonly number: string;
  readonly size?: "large" | "medium" | "small";
}

export function PropertyNumber({
  className = "",
  number,
  size = "medium",
  ...props
}: PropertyNumberProps) {
  return (
    <span
      aria-label={`Casa número ${number}`}
      className={`cr-property-number cr-property-number--${size} ${className}`.trim()}
      {...props}
    >
      {number}
    </span>
  );
}
