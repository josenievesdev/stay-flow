import { expect, test, type Locator, type Page } from "@playwright/test";

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
}

async function waitForPublicInteractions(page: Page) {
  await expect(page.locator(".public-header-menu")).toBeEnabled();
}

function futureStay() {
  const checkIn = new Date();
  checkIn.setUTCFullYear(checkIn.getUTCFullYear() + 2, 7, 14);
  const checkOut = new Date(checkIn);
  checkOut.setUTCDate(checkOut.getUTCDate() + 3);
  const iso = (date: Date) => date.toISOString().slice(0, 10);
  const display = (date: Date) =>
    new Intl.DateTimeFormat("es", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC",
    }).format(date);

  return {
    checkInDisplay: display(checkIn),
    checkInIso: iso(checkIn),
    checkOutDisplay: display(checkOut),
    checkOutIso: iso(checkOut),
  };
}

async function completeStepOne(container: Locator, mobile: boolean) {
  const stay = futureStay();
  await container.locator('select[name="property"]').selectOption("casa-raiz-centro");
  await container.locator('input[name="checkIn"]').fill(stay.checkInDisplay);
  await container.locator('input[name="checkOut"]').fill(stay.checkOutDisplay);

  if (mobile) {
    await container.locator('input[name="roomTypeMobile"][value="private-room"]').check();
  } else {
    await container.locator('select[name="roomType"]:visible').selectOption("private-room");
  }
}

const publicRoutes = [
  { path: "/", heading: "Quédate cerca de lo que viniste a vivir.", level: 1 },
  {
    path: "/sedes",
    heading: "Cada sede responde a la casa y al destino que la rodea.",
    level: 1,
  },
  {
    path: "/sedes/casa-raiz-centro",
    heading: "Casa Raíz Centro",
    level: 1,
  },
  { path: "/reservar", heading: "Consultar una estancia", level: 1 },
  {
    path: "/contacto",
    heading: "La conversación empieza antes de abrir la puerta.",
    level: 1,
  },
] as const;

test("all public routes render without horizontal overflow", async ({ page }) => {
  for (const route of publicRoutes) {
    const response = await page.goto(route.path, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", {
        includeHidden: route.path === "/reservar",
        level: route.level,
        name: route.heading,
      }),
    ).toBeAttached();
    await expectNoHorizontalOverflow(page);
  }
});

test("home keeps its full promise and primary action in the first viewport", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const hero = page.locator(".home-hero");
  const title = hero.getByRole("heading", { level: 1 });
  const action = hero.locator(".home-hero-primary");

  await expect(title).toHaveText("Quédate cerca de lo que viniste a vivir.");
  await expect(title).toBeVisible();
  await expect(title).toBeInViewport();
  await expect(action).toBeEnabled();
  await expect(action).toBeInViewport();

  const titleBox = await title.boundingBox();
  const actionBox = await action.boundingBox();
  expect(titleBox?.x ?? -1).toBeGreaterThanOrEqual(0);
  expect((titleBox?.x ?? 0) + (titleBox?.width ?? 0)).toBeLessThanOrEqual(
    await page.evaluate(() => window.innerWidth),
  );
  expect(actionBox?.y ?? 0).toBeGreaterThan((titleBox?.y ?? 0) + (titleBox?.height ?? 0));
});

test("availability bar adapts without compressing fields on mobile", async (
  { page },
  testInfo,
) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const viewportWidth = testInfo.project.use.viewport?.width ?? 0;
  const availability = page.getByRole("form", { name: "Consultar disponibilidad" });

  if (viewportWidth >= 1024) {
    await expect(availability).toBeVisible();
    await expect(availability.getByLabel("Sede")).toBeVisible();
    await expect(availability.getByLabel("Entrada")).toHaveAttribute(
      "placeholder",
      "dd/mm/aaaa",
    );
    await expect(availability.getByLabel("Salida")).toHaveAttribute(
      "placeholder",
      "dd/mm/aaaa",
    );
    await expect(availability.getByLabel("Huéspedes")).toHaveValue("1");
  } else {
    await expect(availability).toBeHidden();
    await expect(page.locator(".home-hero-primary")).toBeVisible();
  }
});

test("desktop navigation and footer expose every required destination", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single semantic navigation check");
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const navigation = page.getByRole("navigation", { name: "Navegación principal" });
  await expect(navigation.getByRole("link", { name: "Sedes" })).toHaveAttribute(
    "href",
    "/#sedes",
  );
  await expect(navigation.getByRole("link", { name: "Habitaciones" })).toHaveAttribute(
    "href",
    "/#habitaciones",
  );
  await expect(navigation.getByRole("link", { name: "Experiencias" })).toHaveAttribute(
    "href",
    "/#experiencias",
  );
  await expect(navigation.getByRole("link", { name: "Contacto" })).toHaveAttribute(
    "href",
    "/contacto",
  );

  const footer = page.locator("#public-footer");
  for (const label of [
    "Sedes",
    "Habitaciones",
    "Experiencias",
    "Contacto",
    "WhatsApp",
    "Teléfono",
    "Correo",
    "Política de privacidad",
    "Términos y condiciones",
    "Administración",
  ]) {
    await expect(footer.getByRole("link", { name: label, exact: true })).toBeVisible();
  }
  await expect(footer).toContainText("© 2026 Casa Raíz. Todos los derechos reservados.");
});

test("mobile menu is keyboard accessible and opens booking independently", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "mobile-390", "Single mobile-menu flow");
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await page.getByRole("button", { name: "Abrir menú" }).click();
  const menu = page.getByRole("dialog", { name: "Casa Raíz" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("button", { name: "Cerrar menú" })).toBeFocused();
  await expect(menu.getByRole("link", { name: "Sedes" })).toHaveAttribute(
    "href",
    "/#sedes",
  );

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();

  await page.getByRole("button", { name: "Abrir menú" }).click();
  await menu.getByRole("button", { name: "Consultar fechas" }).click();
  const booking = page.locator(".booking-overlay-dialog");
  await expect(menu).toBeHidden();
  await expect(booking).toBeVisible();
  await expect(booking.getByRole("button", { name: "Cerrar consulta" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(booking).toBeHidden();
});

test("desktop booking validates, advances and returns without losing stay data", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop-1280", "Single desktop booking flow");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForPublicInteractions(page);
  await page.locator(".public-header-booking").click();
  const booking = page.locator(".booking-overlay-dialog");

  await booking.getByRole("button", { name: "Continuar", exact: true }).click();
  await expect(booking.getByRole("alert")).toHaveText(
    "Revisa los campos señalados para continuar.",
  );
  await expect(booking.locator('select[name="property"]')).toBeFocused();

  const stay = futureStay();
  await booking.locator('select[name="property"]').selectOption("casa-raiz-centro");
  await booking.locator('input[name="checkIn"]').fill(stay.checkInDisplay);
  await booking.locator('input[name="checkOut"]').fill(stay.checkOutDisplay);
  await booking.getByRole("button", { name: "Continuar", exact: true }).click();
  await expect(booking.locator('select[name="roomType"]:visible')).toBeFocused();

  await booking.locator('select[name="roomType"]:visible').selectOption("private-room");
  await booking.getByRole("button", { name: "Continuar", exact: true }).click();
  await expect(booking).toContainText("Paso 2 de 2: Datos de contacto");
  await booking.getByRole("button", { name: /Volver/ }).click();
  await expect(booking).toContainText("Paso 1 de 2: Información de estadía");
  await expect(booking.locator('select[name="property"]')).toHaveValue("casa-raiz-centro");
  await expect(booking.locator('input[name="checkIn"]')).toHaveValue(stay.checkInDisplay);
  await expect(booking.locator('select[name="roomType"]:visible')).toHaveValue(
    "private-room",
  );
});

test("mobile booking uses a guest stepper and one real step at a time", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "mobile-375", "Single mobile booking flow");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForPublicInteractions(page);
  await page.locator(".home-hero-primary").click();
  const booking = page.locator(".booking-overlay-dialog");

  await expect(booking.getByText("1 Persona")).toBeVisible();
  await booking.getByRole("button", { name: "Aumentar huéspedes" }).click();
  await expect(booking.getByText("2 Personas")).toBeVisible();
  await completeStepOne(booking, true);
  await booking.getByRole("button", { name: "Continuar", exact: true }).click();
  await expect(booking.getByRole("heading", { name: "Datos de contacto" })).toBeVisible();
  await expect(booking.locator('.booking-step-actions button')).toBeInViewport();
  await booking.getByRole("button", { name: /Volver/ }).click();
  await expect(booking.getByText("2 Personas")).toBeVisible();
});

test("direct booking route reuses the flow and generates a structured WhatsApp message", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop-1280", "Single WhatsApp handoff check");
  const stay = futureStay();

  await page.addInitScript(() => {
    const testWindow = window as Window & { __openedWhatsApp?: string };
    window.open = (url) => {
      testWindow.__openedWhatsApp = String(url);
      return null;
    };
  });
  await page.goto(
    `/reservar?sede=casa-raiz-centro&entrada=${encodeURIComponent(stay.checkInDisplay)}&salida=${encodeURIComponent(stay.checkOutDisplay)}&huespedes=2&habitacion=private-room`,
    { waitUntil: "domcontentloaded" },
  );

  const flow = page.locator(".booking-flow");
  await expect(page.locator(".public-header")).toHaveCount(0);
  await expect(page.locator("#public-footer")).toHaveCount(0);
  await expect(flow.locator('input[name="checkIn"]')).toHaveValue(stay.checkInDisplay);
  await expect(flow.locator('input[name="checkOut"]')).toHaveValue(stay.checkOutDisplay);
  await flow.getByRole("button", { name: "Continuar", exact: true }).click();

  await flow.getByLabel("Nombre completo").fill("Andrea Pérez");
  await flow.getByLabel("Teléfono con código de país").fill("+34 612 345 678");
  await flow.getByLabel("Correo electrónico (opcional)").fill("andrea@example.com");
  await flow
    .getByLabel("Mensaje (opcional)")
    .fill("Preferimos una habitación tranquila.");
  await flow.getByRole("checkbox").check();
  await flow.getByRole("button", { name: "Continuar por WhatsApp" }).click();

  await expect(flow.getByRole("status")).toContainText(
    "La consulta está lista para continuar en WhatsApp.",
  );
  const openedUrl = await page.evaluate(
    () => (window as Window & { __openedWhatsApp?: string }).__openedWhatsApp,
  );
  expect(openedUrl).toContain("https://wa.me/15550102345?text=");
  expect(decodeURIComponent(openedUrl ?? "")).toContain("Sede: Casa Raíz Centro");
  expect(decodeURIComponent(openedUrl ?? "")).toContain(
    "Esta es una consulta; todavía no confirma una reserva.",
  );
  await expect(flow.getByRole("link", { name: "Cerrar consulta" })).toHaveAttribute(
    "href",
    "/",
  );
});

test("room carousel exposes all cards and supports arrow-key navigation", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "mobile-390", "Single carousel behavior check");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const carousel = page.getByRole("region", { name: "Habitaciones destacadas" });
  const list = carousel.locator(".featured-room-list");

  await expect(list.locator(".featured-room-item")).toHaveCount(3);
  const scrollSnapType = await list.evaluate(
    (element) => window.getComputedStyle(element).scrollSnapType,
  );
  expect(scrollSnapType).toContain("mandatory");
  await expect(list).toHaveAttribute("data-carousel-ready", "true");
  await list.focus();
  await page.keyboard.press("ArrowRight");
  await expect(carousel.locator(".room-carousel-position")).toContainText(
    "Habitación 2 de 3",
  );
});

test("fixed mobile CTA avoids the hero, final CTA, menu, booking and footer", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "mobile-390", "Single fixed-action check");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const fixedAction = page.locator('[data-mobile-booking-trigger="true"]');

  await expect(fixedAction).toHaveCount(0);
  await page.locator("#habitaciones").scrollIntoViewIfNeeded();
  await expect(fixedAction).toBeVisible();
  await expect(fixedAction.getByRole("button", { name: "Consultar fechas" })).toBeVisible();

  await page.getByRole("button", { name: "Abrir menú" }).click();
  await expect(fixedAction).toHaveCount(0);
  await page.keyboard.press("Escape");

  await page.locator("#final-booking-cta").scrollIntoViewIfNeeded();
  await expect(fixedAction).toHaveCount(0);
  await page.locator("#public-footer").scrollIntoViewIfNeeded();
  await expect(fixedAction).toHaveCount(0);
});

test("booking compositions preserve their reference geometry", async ({ page }, testInfo) => {
  const project = testInfo.project.name;
  test.skip(
    project !== "mobile-390" && project !== "desktop-1366",
    "Representative desktop and mobile geometry only",
  );
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForPublicInteractions(page);

  if (project === "mobile-390") {
    await page.locator(".home-hero-primary").click();
    const sheet = page.locator(".booking-mobile-sheet");
    const box = await sheet.boundingBox();
    expect(box?.y ?? 0).toBeGreaterThanOrEqual(110);
    expect(box?.y ?? 999).toBeLessThanOrEqual(145);
    expect(box?.height ?? 999).toBeLessThanOrEqual(720);
    await expect(sheet.locator(".booking-step-actions")).toBeInViewport();
    return;
  }

  await page.locator(".public-header-booking").click();
  const media = page.locator(".booking-experience-media");
  const panel = page.locator(".booking-mobile-sheet");
  await expect
    .poll(async () => {
      const mediaBox = await media.boundingBox();
      const panelBox = await panel.boundingBox();

      return Math.abs(
        (mediaBox?.x ?? 0) + (mediaBox?.width ?? 0) - (panelBox?.x ?? 0),
      );
    })
    .toBeLessThan(1);
  const mediaBox = await media.boundingBox();
  const panelBox = await panel.boundingBox();
  expect(mediaBox).not.toBeNull();
  expect(panelBox).not.toBeNull();
  expect((panelBox?.width ?? 0) / 1366).toBeGreaterThan(0.33);
  expect((panelBox?.width ?? 0) / 1366).toBeLessThan(0.38);
});

test("primary mobile controls meet the 44px touch target", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-320", "Minimum viewport target check");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const controls = [
    page.locator(".home-hero-primary"),
    page.getByRole("button", { name: "Abrir menú" }),
  ];

  for (const control of controls) {
    const box = await control.boundingBox();
    expect(box).not.toBeNull();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
  }
});

test("unknown property and admin remain isolated from the redesign", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single boundary check");

  const notFoundResponse = await page.goto("/sedes/no-existe", {
    waitUntil: "domcontentloaded",
  });
  expect(notFoundResponse?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Este capítulo todavía no existe." }),
  ).toBeVisible();

  const adminResponse = await page.goto("/admin", { waitUntil: "domcontentloaded" });
  expect(adminResponse?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: "Buenos días, equipo" }),
  ).toBeVisible();
  await expect(page.getByLabel("Sede activa")).toBeVisible();
  await expectNoHorizontalOverflow(page);
});
