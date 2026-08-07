import { expect, test, type Page } from "@playwright/test";

const captureProjects = new Map([
  ["mobile-390", "390x844"],
  ["tablet-768", "768x1024"],
  ["desktop-1366", "1366x768"],
  ["desktop-1440", "1440x900"],
]);

async function waitForUmbral(page: Page) {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2600);
  await expect(page.locator(".umbral-home")).toBeVisible();
  await expect(page.locator(".umbral-home")).toHaveAttribute("data-hydrated", "true");
}

async function revealWholePage(page: Page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const distance = Math.max(320, Math.round(window.innerHeight * 0.78));

    for (let offset = 0; offset < document.documentElement.scrollHeight; offset += distance) {
      window.scrollTo(0, offset);
      await new Promise((resolve) => window.setTimeout(resolve, 90));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}

test("capture Umbral home at the approved viewports", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  test.skip(process.env.CAPTURE_VISUALS !== "1", "Visual capture is opt-in");

  const viewportLabel = captureProjects.get(testInfo.project.name);
  test.skip(!viewportLabel, "Requested visual viewports only");

  await waitForUmbral(page);
  await revealWholePage(page);
  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    path: `artifacts/screenshots/umbral-home-${viewportLabel}.png`,
  });
});

test("capture open index states", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  test.skip(process.env.CAPTURE_VISUALS !== "1", "Visual capture is opt-in");
  test.skip(
    testInfo.project.name !== "mobile-390" && testInfo.project.name !== "desktop-1366",
    "Representative index states only",
  );

  await waitForUmbral(page);
  const mobile = testInfo.project.name === "mobile-390";
  await page
    .getByRole("button", { name: mobile ? "Abrir índice" : "Índice" })
    .click();
  await expect(page.locator("#umbral-menu")).toBeVisible();
  await page.waitForTimeout(500);
  await page.screenshot({
    animations: "disabled",
    path: `artifacts/screenshots/umbral-menu-${mobile ? "mobile-390x844" : "desktop-1366x768"}.png`,
  });
});

test("capture open consultation states", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  test.skip(process.env.CAPTURE_VISUALS !== "1", "Visual capture is opt-in");
  test.skip(
    testInfo.project.name !== "mobile-390" && testInfo.project.name !== "desktop-1366",
    "Representative consultation states only",
  );

  await waitForUmbral(page);
  const mobile = testInfo.project.name === "mobile-390";
  if (mobile) {
    await page.locator(".umbral-mobile-booking-button").click();
    await expect(page.locator(".umbral-booking-sheet-dialog")).toBeVisible();
  } else {
    await page.locator(".umbral-dock-primary").click();
    await expect(page.locator(".umbral-booking-dock")).toHaveAttribute("data-open", "true");
  }
  await page.waitForTimeout(700);
  await page.screenshot({
    animations: "disabled",
    path: `artifacts/screenshots/umbral-booking-${mobile ? "mobile-390x844" : "desktop-1366x768"}.png`,
  });
});

test("capture active room", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  test.skip(process.env.CAPTURE_VISUALS !== "1", "Visual capture is opt-in");
  test.skip(testInfo.project.name !== "desktop-1366", "Desktop active room only");

  await waitForUmbral(page);
  const section = page.locator("#habitaciones");
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  await section.locator(".umbral-room-panel").nth(1).hover();
  await page.waitForTimeout(700);
  await page.screenshot({
    animations: "disabled",
    path: "artifacts/screenshots/umbral-room-active-desktop-1366x768.png",
  });
});

test("capture mobile page ending without fixed-action overlap", async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  test.skip(process.env.CAPTURE_VISUALS !== "1", "Visual capture is opt-in");
  test.skip(testInfo.project.name !== "mobile-390", "Mobile ending only");

  await waitForUmbral(page);
  await page.locator("#umbral-footer").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.screenshot({
    animations: "disabled",
    path: "artifacts/screenshots/umbral-final-mobile-390x844.png",
  });
});
