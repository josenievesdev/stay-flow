import type { HTMLAttributes } from "react";

import type { StatusTone } from "@/types/content";

const toneStyles: Record<StatusTone, string> = {
  accent: "bg-accent/12 text-accent",
  danger: "bg-danger/10 text-danger",
  neutral: "bg-border/55 text-muted",
  success: "bg-success/12 text-success",
  warning: "bg-sand/45 text-primary-strong",
};

interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  readonly tone?: StatusTone;
}

export function StatusBadge({
  className = "",
  tone = "neutral",
  ...props
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex min-h-6 items-center rounded-full px-2.5 py-1 text-xs font-bold leading-none ${toneStyles[tone]} ${className}`}
      {...props}
    />
  );
}
