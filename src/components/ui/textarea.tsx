import type { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  readonly error?: string;
  readonly hint?: string;
  readonly id: string;
  readonly label: string;
}

export function Textarea({
  "aria-describedby": ariaDescribedBy,
  className = "",
  error,
  hint,
  id,
  label,
  required,
  ...props
}: TextareaProps) {
  const descriptionId = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const describedBy = [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0">
      <label className="mb-2 flex items-baseline gap-1 text-xs font-bold" htmlFor={id}>
        {label}
        {required ? <span className="text-accent" aria-hidden="true">*</span> : null}
      </label>
      <textarea
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={`min-h-32 w-full resize-y rounded-md border bg-surface px-3.5 py-3 text-base font-medium text-foreground transition-[border-color,box-shadow,background-color] placeholder:text-muted hover:border-primary/55 focus:border-primary ${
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
