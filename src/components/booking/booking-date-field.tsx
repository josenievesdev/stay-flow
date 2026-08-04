import { Icon } from "@/components/ui/icon";
import { formatDateInput } from "@/lib/dates/display-date";

interface BookingDateFieldProps {
  readonly error?: string;
  readonly id: string;
  readonly label: string;
  readonly name: "checkIn" | "checkOut";
  readonly onChange: (value: string) => void;
  readonly value: string;
}

export function BookingDateField({
  error,
  id,
  label,
  name,
  onChange,
  value,
}: BookingDateFieldProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="booking-field booking-date-field">
      <label htmlFor={id}>{label}</label>
      <div className="booking-date-control">
        <input
          aria-describedby={errorId}
          aria-invalid={error ? true : undefined}
          autoComplete="off"
          data-booking-field={name}
          id={id}
          inputMode="numeric"
          maxLength={10}
          name={name}
          onChange={(event) => onChange(formatDateInput(event.currentTarget.value))}
          pattern="[0-9]{2}/[0-9]{2}/[0-9]{4}"
          placeholder="dd/mm/aaaa"
          required
          type="text"
          value={value}
        />
        <Icon name="calendar" size={19} />
      </div>
      {error ? (
        <p className="booking-field-error" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
