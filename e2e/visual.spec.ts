import { test } from "@playwright/test";

const captureProjects = new Map([
  ["mobile-375", "375x812"],
  ["mobile-390", "390x844"],
  ["tablet-768", "768x1024"],
  ["desktop-1366", "1366x768"],
  ["desktop-1440", "1440x900"],
]);

test("capture the implemented home phase", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  test.skip(process.env.CAPTURE_VISUALS !== "1", "Visual capture is opt-in");

  const viewportLabel = captureProjects.get(testInfo.project.name);
  test.skip(!viewportLabel, "Requested visual viewports only");

  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const distance = Math.max(320, Math.round(window.innerHeight * 0.8));

    for (let offset = 0; offset < document.documentElement.scrollHeight; offset += distance) {
      window.scrollTo(0, offset);
      await new Promise((resolve) => window.setTimeout(resolve, 50));
    }

    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.locator("main").screenshot({
    animations: "disabled",
    path: `artifacts/screenshots/phase-1-home-${viewportLabel}.png`,
  });
});
