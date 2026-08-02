import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { Icon } from "@/components/ui/icon";

export type ButtonVariant =
  | "booking"
  | "ghost"
  | "inverse"
  | "light"
  | "primary"
  | "secondary";
export type ButtonSize = "default" | "large" | "small";

interface ButtonStyleOptions {
  readonly className?: string;
  readonly fullWidth?: boolean;
  readonly size?: ButtonSize;
  readonly variant?: ButtonVariant;
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-md border font-bold transition-[background-color,border-color,color,transform,box-shadow] duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-55";

const variantStyles: Record<ButtonVariant, string> = {
  booking:
    "border-accent bg-accent text-surface hover:border-primary-strong hover:bg-primary-strong",
  ghost:
    "border-transparent bg-transparent text-current hover:border-current/20 hover:bg-current/8",
  inverse:
    "border-surface/55 bg-transparent text-surface hover:border-surface hover:bg-surface hover:text-primary-strong",
  light:
    "border-surface bg-surface text-primary-strong hover:border-primary-strong hover:bg-primary-strong hover:text-surface",
  primary:
    "border-primary bg-primary text-surface hover:border-primary-strong hover:bg-primary-strong",
  secondary:
    "border-border bg-transparent text-foreground hover:border-primary hover:bg-primary/7 hover:text-primary-strong",
};

const sizeStyles: Record<ButtonSize, string> = {
  default: "min-h-12 px-5 text-sm",
  large: "min-h-14 px-6 text-sm",
  small: "min-h-11 px-4 text-xs",
};

export function buttonStyles({
  className = "",
  fullWidth = false,
  size = "default",
  variant = "primary",
}: ButtonStyleOptions = {}): string {
  return [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  Omit<ButtonStyleOptions, "className"> & {
    readonly loading?: boolean;
    readonly loadingLabel?: string;
  };

export function Button({
  children,
  className,
  disabled,
  fullWidth,
  loading = false,
  loadingLabel = "Cargando…",
  size,
  type = "button",
  variant,
  ...props
}: ButtonProps) {
  return (
    <button
      aria-busy={loading || undefined}
      className={buttonStyles({ className, fullWidth, size, variant })}
      disabled={disabled || loading}
      type={type}
      {...props}
    >
      {loading ? (
        <>
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          />
          <span>{loadingLabel}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function PrimaryButton(props: Omit<ButtonProps, "variant">) {
  return <Button variant="primary" {...props} />;
}

export function SecondaryButton(props: Omit<ButtonProps, "variant">) {
  return <Button variant="secondary" {...props} />;
}

export function BookingCTA(props: Omit<ButtonProps, "variant">) {
  return <Button variant="booking" {...props} />;
}

interface TextLinkProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly href: string;
  readonly inverse?: boolean;
  readonly showArrow?: boolean;
}

export function TextLink({
  children,
  className = "",
  href,
  inverse = false,
  showArrow = true,
}: TextLinkProps) {
  return (
    <Link
      className={`group inline-flex min-h-11 items-center gap-2 border-b pb-1 text-sm font-bold transition-colors ${
        inverse
          ? "border-surface/35 text-surface hover:border-surface"
          : "border-primary/35 text-primary-strong hover:border-primary"
      } ${className}`}
      href={href}
    >
      <span>{children}</span>
      {showArrow ? (
        <span className="transition-transform duration-200 group-hover:translate-x-1">
          <Icon name="arrow-right" size={16} />
        </span>
      ) : null}
    </Link>
  );
}

export interface CircularActionProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children"> {
  readonly "aria-label": string;
  readonly icon: "arrow-down" | "arrow-right" | "close" | "menu";
  readonly inverse?: boolean;
}

export function CircularAction({
  "aria-label": ariaLabel,
  className = "",
  icon,
  inverse = false,
  type = "button",
  ...props
}: CircularActionProps) {
  return (
    <button
      aria-label={ariaLabel}
      className={`grid size-12 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-55 ${
        inverse
          ? "border-surface/35 text-surface hover:bg-surface hover:text-primary-strong"
          : "border-border text-primary-strong hover:border-primary hover:bg-primary hover:text-surface"
      } ${className}`}
      type={type}
      {...props}
    >
      <Icon name={icon} size={20} />
    </button>
  );
}
