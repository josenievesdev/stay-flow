export interface CurrencyFormatOptions {
  readonly currency: string;
  readonly locale: string;
}

export function formatCurrency(
  amount: number,
  { currency, locale }: CurrencyFormatOptions,
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
