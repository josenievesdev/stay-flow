import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

interface FieldMessageProps {
  readonly error?: string;
  readonly hint?: string;
  readonly id: string;
}

function FieldMessage({ error, hint, id }: FieldMessageProps) {
  if (!error && !hint) return null;

  return (
    <p className={error ? "cr-field__message cr-field__message--error" : "cr-field__message"} id={id}>
      {error ?? hint}
    </p>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  readonly error?: string;
  readonly hint?: string;
  readonly id: string;
  readonly label: string;
}

export function Input({
  "aria-describedby": ariaDescribedBy,
  className = "",
  error,
  hint,
  id,
  label,
  required,
  ...props
}: InputProps) {
  const messageId = error || hint ? `${id}-message` : undefined;
  const describedBy = [ariaDescribedBy, messageId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="cr-field">
      <label className="cr-field__label" htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={`cr-field__control ${className}`.trim()}
        id={id}
        required={required}
        {...props}
      />
      {messageId ? <FieldMessage error={error} hint={hint} id={messageId} /> : null}
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  readonly error?: string;
  readonly hint?: string;
  readonly id: string;
  readonly label: string;
  readonly options: readonly { readonly label: string; readonly value: string }[];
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
  ...props
}: SelectProps) {
  const messageId = error || hint ? `${id}-message` : undefined;
  const describedBy = [ariaDescribedBy, messageId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="cr-field">
      <label className="cr-field__label" htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <select
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={`cr-field__control cr-field__select ${className}`.trim()}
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
      {messageId ? <FieldMessage error={error} hint={hint} id={messageId} /> : null}
    </div>
  );
}
