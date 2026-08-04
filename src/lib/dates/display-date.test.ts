import { describe, expect, it } from "vitest";

import {
  displayDateToIso,
  formatDateInput,
  isoDateToDisplay,
} from "@/lib/dates/display-date";

describe("display dates", () => {
  it("formats typed digits as dd/mm/aaaa", () => {
    expect(formatDateInput("14082030")).toBe("14/08/2030");
    expect(formatDateInput("14-08-20")).toBe("14/08/20");
  });

  it("converts valid display dates to ISO", () => {
    expect(displayDateToIso("14/08/2030")).toBe("2030-08-14");
    expect(displayDateToIso("31/02/2030")).toBe("");
    expect(displayDateToIso("08/14/2030")).toBe("");
  });

  it("formats ISO defaults for the visible field", () => {
    expect(isoDateToDisplay("2030-08-14")).toBe("14/08/2030");
    expect(isoDateToDisplay("not-a-date")).toBe("");
  });
});
