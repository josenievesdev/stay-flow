import { describe, expect, it } from "vitest";

import { formatCurrency } from "@/lib/currency/format-currency";

describe("formatCurrency", () => {
  it("formats whole amounts with the requested locale and currency", () => {
    expect(
      formatCurrency(1250, {
        currency: "USD",
        locale: "en-US",
      }),
    ).toBe("$1,250");
  });

  it("does not display decimal digits", () => {
    expect(
      formatCurrency(24.49, {
        currency: "USD",
        locale: "en-US",
      }),
    ).toBe("$24");
  });
});
