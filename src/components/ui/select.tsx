import type { SelectHTMLAttributes } from "react";

import { Icon } from "@/components/ui/icon";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  readonly error?: string;
  readonly hint?: string;
  readonly id: string;
  readonly label: string;
  readonly options: readonly { readonly label: string; readonly value: string }[];
  readonly visuallyHiddenLabel?: boolean;
  readonly wrapperClassName?: string;
}

export function Select({
  "aria-describedby": ariaDescribedBy,
  className = "",
  error,
  hint,
  id,
  label,
  options,
  required,
  visuallyHiddenLabel = false,
  wrapperClassName = "",
  ...props
}: SelectProps) {
  const descriptionId = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const describedBy = [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`min-w-0 ${wrapperClassName}`}>
      <label
        className={
          visuallyHiddenLabel
            ? "sr-only"
            : "mb-2 flex items-baseline gap-1 text-xs font-bold text-foreground"
        }
        htmlFor={id}
      >
        {label}
        {required ? <span className="text-accent" aria-hidden="true">*</span> : null}
      </label>
      <div className="relative">
        <select
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={`min-h-13 w-full appearance-none rounded-md border bg-surface py-2.5 pl-3.5 pr-10 text-base font-medium text-foreground transition-[border-color,box-shadow,background-color] hover:border-primary/55 focus:border-primary disabled:cursor-not-allowed disabled:bg-border/35 disabled:text-muted ${
            error ? "border-danger" : "border-border"
          } ${className}`}
          id={id}
          required={required}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
          name="chevron-down"
          size={16}
        />
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-semibold text-danger" id={`${id}-error`}>
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs leading-5 text-muted" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
