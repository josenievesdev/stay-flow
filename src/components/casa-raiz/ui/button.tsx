import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { Icon } from "@/components/casa-raiz/ui/icon";
import type { IconName } from "@/types/casa-raiz";

export type ButtonVariant = "dark" | "ghost" | "primary" | "secondary" | "text";

const variants: Record<ButtonVariant, string> = {
  dark: "cr-button--dark",
  ghost: "cr-button--ghost",
  primary: "cr-button--primary",
  secondary: "cr-button--secondary",
  text: "cr-button--text",
};

function buttonClassName(variant: ButtonVariant, className: string): string {
  return `cr-button ${variants[variant]} ${className}`.trim();
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly icon?: IconName;
  readonly loading?: boolean;
  readonly loadingLabel?: string;
  readonly variant?: ButtonVariant;
}

export function Button({
  children,
  className = "",
  disabled,
  icon,
  loading = false,
  loadingLabel = "Cargando",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      aria-busy={loading || undefined}
      className={buttonClassName(variant, className)}
      disabled={disabled || loading}
      type={type}
      {...props}
    >
      <span>{loading ? loadingLabel : children}</span>
      {icon ? <Icon name={icon} size={16} /> : null}
    </button>
  );
}

interface ButtonLinkProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly href: string;
  readonly icon?: IconName;
  readonly variant?: ButtonVariant;
}

export function ButtonLink({
  children,
  className = "",
  href,
  icon,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link className={buttonClassName(variant, className)} href={href}>
      <span>{children}</span>
      {icon ? <Icon name={icon} size={16} /> : null}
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
      <Icon name={icon} size={18} />
    </button>
  );
}
