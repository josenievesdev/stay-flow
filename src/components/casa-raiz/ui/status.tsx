import type { HTMLAttributes } from "react";

import type { PropertyStatus } from "@/types/casa-raiz";

export type StatusTone = "danger" | "info" | "neutral" | "success" | "warning";

interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  readonly dot?: boolean;
  readonly tone?: StatusTone;
}

export function StatusBadge({
  children,
  className = "",
  dot = false,
  tone = "neutral",
  ...props
}: StatusBadgeProps) {
  return (
    <span className={`cr-status-badge cr-status-badge--${tone} ${className}`.trim()} {...props}>
      {dot ? <i aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export const propertyStatusLabels: Record<PropertyStatus, string> = {
  detected: "Detectada",
  in_study: "En estudio",
  negotiating: "Negociación",
  in_renovation: "En obra",
  open: "Abierta",
};

const propertyStatusTones: Record<PropertyStatus, StatusTone> = {
  detected: "neutral",
  in_study: "info",
  negotiating: "warning",
  in_renovation: "warning",
  open: "success",
};

interface PropertyStatusProps extends Omit<StatusBadgeProps, "tone"> {
  readonly status: PropertyStatus;
}

export function PropertyStatus({ status, ...props }: PropertyStatusProps) {
  return (
    <StatusBadge dot tone={propertyStatusTones[status]} {...props}>
      {propertyStatusLabels[status]}
    </StatusBadge>
  );
}

export function StatusPill(props: StatusBadgeProps) {
  return <StatusBadge dot {...props} />;
}
