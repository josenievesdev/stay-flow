import { describe, expect, it } from "vitest";

import { formatShortDate } from "@/lib/dates/format-date";

describe("formatShortDate", () => {
  it("formats dates in UTC to avoid property timezone drift", () => {
    expect(formatShortDate(new Date("2026-08-02T23:30:00Z"), "en-US")).toBe(
      "Aug 2, 2026",
    );
  });
});
