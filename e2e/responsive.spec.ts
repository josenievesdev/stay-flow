import { expect, test, type Locator, type Page } from "@playwright/test";

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
}

async function waitForUmbralInteractions(page: Page) {
  await expect(page.locator(".umbral-home")).toHaveAttribute("data-hydrated", "true");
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
  { path: "/", heading: /Entrar es la mitad.*del viaje\./, level: 1 },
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

test("all public routes render without horizontal overflow", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single route-boundary check");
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

test("Umbral keeps its thesis and consultation in the first viewport", async (
  { page },
  testInfo,
) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  const heading = page.getByRole("heading", {
    level: 1,
    name: /Entrar es la mitad.*del viaje\./,
  });

  await expect(heading).toBeVisible();
  await expect(heading).toBeInViewport();
  await expectNoHorizontalOverflow(page);

  const viewportWidth = testInfo.project.use.viewport?.width ?? 0;
  if (viewportWidth < 900) {
    await expect(page.locator(".umbral-mobile-actions")).toBeVisible();
    await expect(page.locator(".umbral-booking-dock")).toBeHidden();
  } else {
    await expect(page.locator(".umbral-booking-dock")).toBeVisible();
    await expect(page.locator(".umbral-mobile-actions")).toBeHidden();
  }
});

test("home navigation uses only the approved anchors", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single semantic navigation check");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);

  const navigation = page.getByRole("navigation", {
    name: "Navegación principal de Umbral",
  });
  await expect(navigation.getByRole("link", { name: "La sede" })).toHaveAttribute(
    "href",
    "/#sede",
  );
  await expect(navigation.getByRole("link", { name: "Habitaciones" })).toHaveAttribute(
    "href",
    "/#habitaciones",
  );
  await expect(navigation.getByRole("link", { name: "La colección" })).toHaveAttribute(
    "href",
    "/#coleccion",
  );

  const footer = page.locator("#umbral-footer");
  await expect(footer.getByRole("link", { name: "Contacto" })).toHaveAttribute(
    "href",
    "/#contacto",
  );
});

test("mobile index traps focus, follows anchors, closes with Escape and locks scroll", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "mobile-390", "Single mobile index flow");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  const trigger = page.getByRole("button", { name: "Abrir índice" });

  await trigger.click();
  const menu = page.locator("#umbral-menu");
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("button", { name: "Cerrar índice" })).toBeFocused();
  await expect(page.locator("html")).toHaveClass(/umbral-scroll-locked/);
  await expect(menu.getByRole("link", { name: "La sede" })).toHaveAttribute(
    "href",
    "/#sede",
  );

  await page.keyboard.press("Shift+Tab");
  expect(
    await page.evaluate(() => {
      const dialog = document.getElementById("umbral-menu");
      return Boolean(dialog?.contains(document.activeElement));
    }),
  ).toBe(true);

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.locator("html")).not.toHaveClass(/umbral-scroll-locked/);
  await expect(trigger).toBeFocused();

  await trigger.click();
  await menu.getByRole("link", { name: "La sede" }).click();
  await expect(page).toHaveURL(/\/#sede$/);
  await expect(menu).toBeHidden();
});

test("desktop index opens the inline consultation without creating a route", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single desktop index flow");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);

  await page.getByRole("button", { name: "Índice" }).click();
  const menu = page.locator("#umbral-menu");
  await expect(menu).toBeVisible();
  await expect(menu.locator(".umbral-menu-image")).toBeVisible();
  await menu.getByRole("button", { name: "Consultar fechas" }).click();

  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".umbral-booking-dock")).toHaveAttribute("data-open", "true");
});

test("mobile consultation changes date steps, room and guest state", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "mobile-390", "Single mobile consultation flow");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  await page.locator(".umbral-mobile-booking-button").click();

  const sheet = page.locator(".umbral-booking-sheet-dialog");
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole("button", { name: "Cerrar consulta" })).toBeFocused();
  await expect(page.locator("html")).toHaveClass(/umbral-scroll-locked/);
  await expect(sheet.locator("[data-booking-step]")).toHaveAttribute(
    "data-booking-step",
    "arrival",
  );

  await sheet.getByRole("button", { name: "Elegir 3 de septiembre como llegada" }).click();
  await expect(sheet.locator("[data-booking-step]")).toHaveAttribute(
    "data-booking-step",
    "departure",
  );
  await sheet.getByRole("button", { name: "Elegir 8 de septiembre como salida" }).click();
  await expect(sheet.locator("[data-booking-step]")).toHaveAttribute(
    "data-booking-step",
    "complete",
  );
  await expect(sheet.getByText("03 sep — 08 sep")).toBeVisible();

  const privateRoom = sheet.getByRole("button", {
    name: /^Privada\s+Tarifa por confirmar$/,
  });
  await privateRoom.click();
  await expect(privateRoom).toHaveAttribute("aria-pressed", "true");
  await sheet.getByRole("button", { name: "Aumentar huéspedes" }).click();
  await expect(sheet.getByLabel("3 huéspedes")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(page.locator("html")).not.toHaveClass(/umbral-scroll-locked/);
});

test("desktop dock expands, preserves selections and closes with Escape", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop-1280", "Single desktop dock flow");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  const dock = page.locator(".umbral-booking-dock");

  await dock.getByRole("button", { name: /Consultar fechas/ }).click();
  await expect(dock).toHaveAttribute("data-open", "true");
  await expect(dock.locator("#umbral-booking-dock-panel")).toBeVisible();
  await expect(page.locator("html")).not.toHaveClass(/umbral-scroll-locked/);

  await dock.getByRole("button", { name: "Elegir 4 de septiembre como llegada" }).click();
  await dock.getByRole("button", { name: "Elegir 9 de septiembre como salida" }).click();
  await dock.getByRole("button", { name: "Privada superior" }).click();
  await expect(dock.locator(".umbral-dock-room strong")).toHaveText("Privada superior");
  await expect(dock).toContainText("04 sep — 09 sep");

  await page.keyboard.press("Escape");
  await expect(dock).toHaveAttribute("data-open", "false");
});

test("rooms expand on hover and keyboard focus, then open the matching query", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single room interaction check");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  const rooms = page.locator(".umbral-room-panel");
  await page.locator("#habitaciones").scrollIntoViewIfNeeded();
  await expect(rooms).toHaveCount(3);

  await rooms.nth(1).hover();
  await expect(rooms.nth(1)).toHaveAttribute("data-active", "true");
  await expect
    .poll(async () => {
      const first = await rooms.nth(0).boundingBox();
      const second = await rooms.nth(1).boundingBox();
      return (second?.width ?? 0) - (first?.width ?? 0);
    })
    .toBeGreaterThan(80);

  await rooms.nth(2).getByRole("button", { name: "Activar habitación Privada superior" }).focus();
  await expect(rooms.nth(2)).toHaveAttribute("data-active", "true");
  await page.keyboard.press("Enter");
  await expect(
    rooms.nth(2).getByRole("button", { name: "Activar habitación Privada superior" }),
  ).toHaveAttribute("aria-pressed", "true");

  await page
    .locator(".umbral-room-list article")
    .nth(2)
    .getByRole("button", { name: /Consultar fechas/ })
    .click();
  await expect(page.locator(".umbral-booking-dock")).toHaveAttribute("data-open", "true");
  await expect(page.locator(".umbral-dock-room strong")).toHaveText("Privada superior");
});

test("mobile rooms keep scroll snap and keyboard activation", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-390", "Single mobile room behavior");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  const track = page.getByRole("region", { name: "Habitaciones" });
  await track.scrollIntoViewIfNeeded();
  await expect(track.locator("article")).toHaveCount(3);
  expect(await track.evaluate((element) => getComputedStyle(element).scrollSnapType)).toContain(
    "mandatory",
  );

  await track.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".umbral-room-panel").nth(1)).toHaveAttribute(
    "data-active",
    "true",
  );
  await track
    .locator("article")
    .nth(1)
    .getByRole("button", { name: /Consultar fechas/ })
    .click();
  await expect(page.locator(".umbral-booking-sheet-dialog")).toBeVisible();
  await expect(
    page
      .locator(".umbral-booking-sheet-dialog")
      .getByRole("button", { name: /^Privada\s+Tarifa por confirmar$/ }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("WhatsApp actions use the centralized provisional configuration", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop-1280", "Single WhatsApp href check");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  const whatsapp = page.locator('[data-whatsapp-link="true"]').first();

  await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/15550102345\?text=/);
  const href = await whatsapp.getAttribute("href");
  expect(decodeURIComponent(href ?? "")).toContain("no confirma una reserva");
});

test("reduced motion leaves content visible and removes parallax", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1280", "Single reduced-motion check");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  const home = page.locator(".umbral-home");
  await expect(home).toHaveAttribute("data-reduced-motion", "true");
  await expect(page.locator("#sede h2")).toHaveCSS("opacity", "1");

  await page.locator("#coleccion").scrollIntoViewIfNeeded();
  await expect(page.locator(".umbral-experience > div").first()).toHaveCSS("transform", "none");
  const veilTransform = await page
    .locator(".umbral-entry-veil")
    .evaluate((element) => getComputedStyle(element).transform);
  expect(veilTransform === "none" || veilTransform === "matrix(1, 0, 0, 0, 0, 0)").toBe(true);
});

test("fixed mobile action yields to the footer without covering content", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "mobile-390", "Single fixed-action check");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  const action = page.locator(".umbral-mobile-actions");
  await expect(action).toBeVisible();

  const actionBox = await action.boundingBox();
  expect(actionBox?.height ?? 0).toBeGreaterThanOrEqual(70);
  expect((actionBox?.y ?? 0) + (actionBox?.height ?? 0)).toBeLessThanOrEqual(844);

  const footer = page.locator("#umbral-footer");
  await footer.scrollIntoViewIfNeeded();
  await expect(page.locator(".umbral-home")).toHaveAttribute("data-footer-visible", "true");
  await expect(action).toHaveCSS("opacity", "0");
  await expect(footer.getByRole("link", { name: "Contacto" })).toBeInViewport();
});

test("minimum mobile controls preserve 44px touch targets", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-320", "Minimum viewport target check");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForUmbralInteractions(page);
  const initialControls = [
    page.getByRole("button", { name: "Abrir índice" }),
    page.locator(".umbral-mobile-booking-button"),
  ];

  for (const control of initialControls) {
    const box = await control.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
  }

  await page.locator(".umbral-mobile-booking-button").click();
  const sheet = page.locator(".umbral-booking-sheet-dialog");
  const dateBox = await sheet.getByRole("button", { name: /Elegir 1 de septiembre/ }).boundingBox();
  const roomBox = await sheet
    .getByRole("button", { name: /^Compartida\s+Tarifa por confirmar$/ })
    .boundingBox();
  expect(dateBox?.height ?? 0).toBeGreaterThanOrEqual(44);
  expect(dateBox?.width ?? 0).toBeGreaterThanOrEqual(44);
  expect(roomBox?.height ?? 0).toBeGreaterThanOrEqual(44);
});

test("direct booking route still reuses its two-step WhatsApp flow", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop-1280", "Single direct-route flow");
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
  await expect(page.locator(".umbral-home")).toHaveCount(0);
  await expect(page.locator(".public-header")).toHaveCount(0);
  await expect(flow.locator('input[name="checkIn"]')).toHaveValue(stay.checkInDisplay);
  await completeStepOne(flow, false);
  await flow.getByRole("button", { name: "Continuar", exact: true }).click();
  await flow.getByLabel("Nombre completo").fill("Andrea Pérez");
  await flow.getByLabel("Teléfono con código de país").fill("+34 612 345 678");
  await flow.getByRole("checkbox").check();
  await flow.getByRole("button", { name: "Continuar por WhatsApp" }).click();

  const openedUrl = await page.evaluate(
    () => (window as Window & { __openedWhatsApp?: string }).__openedWhatsApp,
  );
  expect(openedUrl).toContain("https://wa.me/15550102345?text=");
  expect(decodeURIComponent(openedUrl ?? "")).toContain(
    "Esta es una consulta; todavía no confirma una reserva.",
  );
});

test("unknown property and admin remain isolated from Umbral", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single boundary check");

  const notFoundResponse = await page.goto("/sedes/no-existe", {
    waitUntil: "domcontentloaded",
  });
  expect(notFoundResponse?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Este capítulo todavía no existe." }),
  ).toBeVisible();
  await expect(page.locator(".umbral-home")).toHaveCount(0);

  const adminResponse = await page.goto("/admin", { waitUntil: "domcontentloaded" });
  expect(adminResponse?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: "Buenos días, equipo" }),
  ).toBeVisible();
  await expect(page.getByLabel("Sede activa")).toBeVisible();
  await expect(page.locator(".umbral-home")).toHaveCount(0);
  await expectNoHorizontalOverflow(page);
});
