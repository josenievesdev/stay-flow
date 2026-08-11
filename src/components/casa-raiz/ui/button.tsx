import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { Icon } from "@/components/ui/icon";
import type { IconName } from "@/types/content";

export type CasaRaizButtonVariant = "dark" | "primary" | "secondary" | "text";

const variantClassNames: Record<CasaRaizButtonVariant, string> = {
  dark: "cr-button--dark",
  primary: "cr-button--primary",
  secondary: "cr-button--secondary",
  text: "cr-button--text",
};

export function casaRaizButtonClassName(
  variant: CasaRaizButtonVariant = "primary",
  className = "",
): string {
  return `cr-button ${variantClassNames[variant]} ${className}`.trim();
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly loading?: boolean;
  readonly loadingLabel?: string;
  readonly variant?: CasaRaizButtonVariant;
}

export function Button({
  children,
  className = "",
  disabled,
  loading = false,
  loadingLabel = "Cargando",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      aria-busy={loading || undefined}
      className={casaRaizButtonClassName(variant, className)}
      disabled={disabled || loading}
      type={type}
      {...props}
    >
      {loading ? loadingLabel : children}
    </button>
  );
}

interface ButtonLinkProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly href: string;
  readonly variant?: CasaRaizButtonVariant;
}

export function ButtonLink({
  children,
  className = "",
  href,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link className={casaRaizButtonClassName(variant, className)} href={href}>
      {children}
    </Link>
  );
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly "aria-label": string;
  readonly icon: IconName;
}

export function IconButton({
  "aria-label": ariaLabel,
  className = "",
  icon,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      aria-label={ariaLabel}
      className={`cr-icon-button ${className}`.trim()}
      type={type}
      {...props}
    >
      <Icon name={icon} size={19} />
    </button>
  );
}
