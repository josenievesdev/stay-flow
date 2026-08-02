import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  readonly error?: string;
  readonly hint?: string;
  readonly id: string;
  readonly label: string;
  readonly visuallyHiddenLabel?: boolean;
  readonly wrapperClassName?: string;
}

export function Input({
  "aria-describedby": ariaDescribedBy,
  className = "",
  error,
  hint,
  id,
  label,
  required,
  visuallyHiddenLabel = false,
  wrapperClassName = "",
  ...props
}: InputProps) {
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
      <input
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={`min-h-13 w-full min-w-0 rounded-md border bg-surface px-3.5 text-base font-medium text-foreground transition-[border-color,box-shadow,background-color] placeholder:text-muted hover:border-primary/55 focus:border-primary disabled:cursor-not-allowed disabled:bg-border/35 disabled:text-muted ${
          error ? "border-danger" : "border-border"
        } ${className}`}
        id={id}
        required={required}
        {...props}
      />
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
