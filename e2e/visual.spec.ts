import { test } from "@playwright/test";

const captureProjects = new Map([
  ["mobile-375", "375x812"],
  ["mobile-390", "390x844"],
  ["tablet-768", "768x1024"],
  ["desktop-1366", "1366x768"],
  ["desktop-1440", "1440x900"],
]);

async function settlePage(page: import("@playwright/test").Page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const distance = Math.max(320, Math.round(window.innerHeight * 0.8));

    for (let offset = 0; offset < document.documentElement.scrollHeight; offset += distance) {
      window.scrollTo(0, offset);
      await new Promise((resolve) => window.setTimeout(resolve, 45));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
}

test("capture Stitch v4 home at the approved viewports", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  test.skip(process.env.CAPTURE_VISUALS !== "1", "Visual capture is opt-in");

  const viewportLabel = captureProjects.get(testInfo.project.name);
  test.skip(!viewportLabel, "Requested visual viewports only");

  await page.goto("/", { waitUntil: "networkidle" });
  await settlePage(page);
  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    path: `artifacts/screenshots/stitch-v4-home-${viewportLabel}.png`,
  });
});

test("capture desktop booking steps", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  test.skip(process.env.CAPTURE_VISUALS !== "1", "Visual capture is opt-in");
  test.skip(testInfo.project.name !== "desktop-1366", "Desktop form capture only");

  await page.setViewportSize({ width: 1600, height: 1280 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator(".public-header-booking").click();
  const dialog = page.locator(".booking-overlay-dialog");
  await page.waitForTimeout(350);
  await dialog.screenshot({
    animations: "disabled",
    path: "artifacts/screenshots/stitch-v4-booking-desktop-step-1.png",
  });

  await dialog.locator('select[name="property"]').selectOption("casa-raiz-centro");
  await dialog.locator('input[name="checkIn"]').fill("14/08/2030");
  await dialog.locator('input[name="checkOut"]').fill("17/08/2030");
  await dialog.locator('select[name="roomType"]:visible').selectOption("private-room");
  await dialog.getByRole("button", { name: "Continuar", exact: true }).click();
  await dialog.screenshot({
    animations: "disabled",
    path: "artifacts/screenshots/stitch-v4-booking-desktop-step-2.png",
  });
});

test("capture mobile booking steps", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  test.skip(process.env.CAPTURE_VISUALS !== "1", "Visual capture is opt-in");
  test.skip(testInfo.project.name !== "mobile-390", "Mobile form capture only");

  await page.setViewportSize({ width: 375, height: 850 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator(".home-hero-primary").click();
  const dialog = page.locator(".booking-overlay-dialog");
  await page.waitForTimeout(350);
  await dialog.screenshot({
    animations: "disabled",
    path: "artifacts/screenshots/stitch-v4-booking-mobile-step-1.png",
  });

  await dialog.locator('select[name="property"]').selectOption("casa-raiz-centro");
  await dialog.locator('input[name="checkIn"]').fill("14/08/2030");
  await dialog.locator('input[name="checkOut"]').fill("17/08/2030");
  await dialog.locator('input[name="roomTypeMobile"][value="private-room"]').check();
  await dialog.getByRole("button", { name: "Continuar", exact: true }).click();
  await dialog.screenshot({
    animations: "disabled",
    path: "artifacts/screenshots/stitch-v4-booking-mobile-step-2.png",
  });
});
