import { expect, test, type Locator, type Page } from "@playwright/test";

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));

  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
}

async function expectInsideViewport(locator: Locator, page: Page) {
  const box = await locator.boundingBox();
  const viewport = page.viewportSize();

  expect(box).not.toBeNull();
  expect(box?.x ?? -1).toBeGreaterThanOrEqual(-1);
  expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual((viewport?.width ?? 0) + 1);
}

async function openHome(page: Page) {
  const response = await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.locator('[data-design-foundation="pen"]')).toBeVisible();
}

test("Pen home exposes the collection, registry and primary actions", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single content contract check");
  await openHome(page);

  await expect(
    page.getByRole("heading", { level: 1, name: "Una casa echa raíz. Después otra." }),
  ).toBeVisible();

  const registryEntries = page.locator(".cr-registry-list > li");
  await expect(registryEntries).toHaveCount(4);
  await expect(registryEntries.nth(0)).toContainText("Casa Raíz 001");
  await expect(registryEntries.nth(0)).toContainText("Abierta");
  await expect(page.locator(".cr-registry-list .cr-demo-label")).toHaveCount(3);

  await expect(page.getByRole("link", { name: "Solicitar estancia" }).first()).toHaveAttribute(
    "href",
    "/solicitar-estancia",
  );
  await expect(page.getByRole("link", { name: "Presentar una propiedad" })).toHaveAttribute(
    "href",
    "/contacto",
  );
});

test("public navigation reaches Pen sections and the deferred stay route", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single navigation check");
  await openHome(page);

  const navigation = page.getByRole("navigation", { name: "Navegación principal" });
  await expect(navigation.getByRole("link", { name: "El registro" })).toHaveAttribute(
    "href",
    "/#registro",
  );
  await expect(navigation.getByRole("link", { name: "Casa 001" })).toHaveAttribute(
    "href",
    "/#casa-001",
  );
  await expect(navigation.getByRole("link", { name: "Habitaciones" })).toHaveAttribute(
    "href",
    "/#habitaciones",
  );

  await page.getByRole("link", { name: "Solicitar estancia" }).first().click();
  await expect(page).toHaveURL(/\/solicitar-estancia$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "La conversación directa está en preparación.",
    }),
  ).toBeVisible();
});

test("mobile navigation remains usable with 44px targets", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-390", "Representative mobile navigation");
  await openHome(page);

  const menu = page.locator(".cr-public-menu");
  const trigger = menu.locator("summary");
  const triggerBox = await trigger.boundingBox();
  expect(triggerBox?.height ?? 0).toBeGreaterThanOrEqual(44);
  expect(triggerBox?.width ?? 0).toBeGreaterThanOrEqual(44);

  await trigger.click();
  await expect(menu).toHaveAttribute("open", "");
  const mobileNavigation = page.getByRole("navigation", { name: "Navegación móvil" });
  await expect(mobileNavigation).toBeVisible();

  for (const link of await mobileNavigation.getByRole("link").all()) {
    const box = await link.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  }

  await mobileNavigation.getByRole("link", { name: "El registro" }).click();
  await expect(page).toHaveURL(/\/#registro$/);
  await expect(page.locator("#registro")).toBeInViewport();
});

test("required public viewports preserve the full home composition", async ({ page }) => {
  await openHome(page);
  await expectNoHorizontalOverflow(page);

  const checkpoints = [
    page.getByRole("heading", { level: 1 }),
    page.locator("#registro .cr-registry-list > li").first(),
    page.locator("#casa-001 h2"),
    page.locator("#habitaciones .cr-room-card").first(),
    page.locator(".cr-direct-stay h2"),
    page.locator(".cr-property-capture h2"),
    page.locator(".cr-public-footer__brand"),
  ];

  for (const checkpoint of checkpoints) {
    await checkpoint.scrollIntoViewIfNeeded();
    await expect(checkpoint).toBeVisible();
    await expectInsideViewport(checkpoint, page);
    await expectNoHorizontalOverflow(page);
  }

  const viewport = page.viewportSize();
  if ((viewport?.width ?? 0) <= 430) {
    for (const action of await page.locator(".cr-site .cr-button:visible").all()) {
      const box = await action.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
  }
});

test("home keeps a basic accessible document structure", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single semantics check");
  await openHome(page);

  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator("main#main-content")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.locator(".cr-skip-link")).toHaveAttribute("href", "#main-content");

  const images = page.locator(".cr-site img");
  expect(await images.count()).toBeGreaterThanOrEqual(6);
  for (const image of await images.all()) {
    await expect(image).not.toHaveAttribute("alt", "");
  }
});

test("home loads no temporary image providers", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single asset-origin check");
  await openHome(page);
  await page.locator(".cr-public-footer").scrollIntoViewIfNeeded();

  const sources = await page.locator(".cr-site img").evaluateAll((images) =>
    images.flatMap((image) => [image.getAttribute("src"), image.getAttribute("srcset")]),
  );
  const serialized = sources.filter(Boolean).join(" ");

  expect(serialized).not.toMatch(/googleusercontent\.com|lh3\.googleusercontent\.com/i);
  expect(serialized).not.toMatch(/claude|stitch/i);
  expect(serialized).toContain("%2Fimages%2Fcasa-raiz%2F");
});
