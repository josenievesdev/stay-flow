import { expect, test, type Locator, type Page } from "@playwright/test";

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));

  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 1);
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

test("home reproduces the Pen collection contract", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single content contract check");
  await openHome(page);

  await expect(
    page.getByRole("heading", { level: 1, name: "Una casa echa raíz. Después otra." }),
  ).toBeVisible();
  await expect(page.locator("#concepto")).toBeAttached();
  await expect(page.locator("#registro")).toBeAttached();
  await expect(page.locator("#casa-001")).toBeAttached();
  await expect(page.locator("#habitaciones")).toBeAttached();
  await expect(page.locator(".cr-direct-booking")).toBeAttached();
  await expect(page.locator("#diario")).toBeAttached();

  await expect(page.locator(".cr-registry-row")).toHaveCount(4);
  await expect(page.locator(".cr-room-card")).toHaveCount(3);
});

test("Pen reference dimensions remain stable", async ({ page }, testInfo) => {
  test.skip(
    !["desktop-1440", "mobile-390"].includes(testInfo.project.name),
    "Reference viewport geometry",
  );
  await openHome(page);

  if (testInfo.project.name === "desktop-1440") {
    const expectedHeights = [
      [".cr-home-hero", 900],
      [".cr-manifesto", 726],
      [".cr-registry", 1038],
      [".cr-property-preview", 1648],
      [".cr-direct-booking", 661],
      [".cr-public-footer", 629],
    ] as const;

    for (const [selector, expectedHeight] of expectedHeights) {
      const height = await page.locator(selector).evaluate((element) =>
        element.getBoundingClientRect().height,
      );
      expect(Math.abs(height - expectedHeight), selector).toBeLessThanOrEqual(1);
    }
  } else {
    const heroHeight = await page.locator(".cr-home-hero").evaluate((element) =>
      element.getBoundingClientRect().height,
    );
    const stayBarHeight = await page.locator(".cr-mobile-stay-bar").evaluate((element) =>
      element.getBoundingClientRect().height,
    );
    expect(heroHeight).toBeGreaterThanOrEqual(429);
    expect(heroHeight).toBeLessThanOrEqual(430);
    expect(stayBarHeight).toBeGreaterThanOrEqual(89);
  }
});

test("public navigation reaches sections and implemented routes", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single navigation check");
  await openHome(page);

  const navigation = page.getByRole("navigation", { name: "Navegación principal" });
  const expectedLinks = [
    ["La colección", "/#registro"],
    ["Concepto", "/#concepto"],
    ["Casa 001", "/#casa-001"],
    ["Diario", "/#diario"],
  ] as const;

  for (const [name, href] of expectedLinks) {
    await expect(navigation.getByRole("link", { name })).toHaveAttribute("href", href);
    await expect(page.locator(href.slice(1))).toHaveCount(1);
  }

  for (const route of ["/casas/casa-raiz-001", "/solicitar-estancia", "/admin"]) {
    const response = await page.request.get(route);
    expect(response.status(), route).toBe(200);
  }
});

test("registry preserves number, state and DEMO boundaries", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single registry check");
  await openHome(page);

  const entries = page.locator(".cr-registry-row");
  await expect(entries).toHaveCount(4);
  await expect(entries.nth(0)).toContainText("001");
  await expect(entries.nth(0)).toContainText("Abierta");
  await expect(entries.nth(1)).toHaveAttribute("data-classification", "demo");
  await expect(entries.nth(2)).toHaveAttribute("data-classification", "demo");
  await expect(entries.nth(3)).toHaveAttribute("data-classification", "demo");
  await expect(entries.nth(0).getByRole("link", { name: /Ver la casa/ })).toHaveAttribute(
    "href",
    "/casas/casa-raiz-001",
  );
});

test("mobile navigation has usable targets and closes after selection", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-390", "Representative mobile navigation");
  await openHome(page);

  const menu = page.locator(".cr-public-mobile-menu");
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

  await mobileNavigation.getByRole("link", { name: "La colección" }).click();
  await expect(page).toHaveURL(/\/#registro$/);
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(page.locator("#registro")).toBeInViewport();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await mobileNavigation.getByRole("link", { name: "Casa 001" }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(trigger).toBeFocused();
});

test("required viewports preserve the Pen composition", async ({ page }) => {
  await openHome(page);
  await expectNoHorizontalOverflow(page);

  const checkpoints = [
    page.getByRole("heading", { level: 1 }),
    page.locator("#registro .cr-registry-row").first(),
    page.locator("#casa-001 h2").first(),
    page.locator("#habitaciones").first(),
    page.locator(".cr-room-card").first(),
    page.locator(".cr-direct-booking h2"),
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
    const stayAction = page.locator(".cr-mobile-stay-bar a");
    await expect(stayAction).toBeVisible();
    const box = await stayAction.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    expect(await page.locator(".cr-manifesto").isVisible()).toBe(false);
    for (const link of await page.locator(".cr-public-footer__columns nav a").all()) {
      const box = await link.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
  }
});

test("home keeps a basic accessible document structure", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single accessibility check");
  await openHome(page);

  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator("main#main-content")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  expect(await page.locator("[id]").evaluateAll((nodes) => {
    const ids = nodes.map((node) => node.id);
    return new Set(ids).size === ids.length;
  })).toBe(true);

  await page.keyboard.press("Tab");
  const skipLink = page.locator(".cr-skip-link");
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();

  for (const image of await page.locator(".cr-site img").all()) {
    await expect(image).not.toHaveAttribute("alt", "");
  }
});

test("home uses only local Casa Raíz media", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single media-origin check");
  await openHome(page);
  await page.locator(".cr-public-footer").scrollIntoViewIfNeeded();

  const sources = await page.locator(".cr-site img").evaluateAll((images) =>
    images.flatMap((image) => [image.getAttribute("src"), image.getAttribute("srcset")]),
  );
  const serialized = sources.filter(Boolean).join(" ");

  expect(serialized).not.toMatch(/https?:\/\/(?!localhost)/i);
  expect(serialized).toContain("%2Fimages%2Fcasa-raiz%2F");
});
