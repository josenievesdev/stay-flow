import { expect, test, type Page } from "@playwright/test";

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));

  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
}

const publicRoutes = [
  {
    path: "/",
    heading: "Hostales que conectan con cada destino.",
  },
  {
    path: "/sedes",
    heading: "Cada sede responde a la casa y al destino que la rodea.",
  },
  {
    path: "/sedes/casa-raiz-centro",
    heading: "Una casa para llegar. Un barrio para descubrir.",
  },
  {
    path: "/reservar",
    heading: "Cuéntanos cómo quieres vivir la próxima estancia.",
  },
  {
    path: "/contacto",
    heading: "La conversación empieza antes de abrir la puerta.",
  },
] as const;

test("all public routes render without horizontal overflow", async ({ page }) => {
  for (const route of publicRoutes) {
    const response = await page.goto(route.path, { waitUntil: "domcontentloaded" });

    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: route.heading })).toBeVisible();
    await expectNoHorizontalOverflow(page);
  }
});

test("home keeps the primary inquiry action in the first viewport", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const inquiryButton = page
    .getByRole("main")
    .getByRole("button", { name: "Consultar estancia" });
  await expect(inquiryButton).toBeVisible();
  await expect(inquiryButton).toBeInViewport();
});

test("home hero respects its type and height limits", async ({ page }, testInfo) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const viewport = testInfo.project.use.viewport;
  const hero = page.locator("section.corporate-hero");
  const title = hero.getByRole("heading", { level: 1 });
  const description = hero.locator("h1 + p");
  const titleMetrics = await title.evaluate((element) => {
    const styles = window.getComputedStyle(element);
    const lineHeight = Number.parseFloat(styles.lineHeight);

    return {
      fontSize: Number.parseFloat(styles.fontSize),
      lines: Math.round(element.getBoundingClientRect().height / lineHeight),
    };
  });
  const descriptionLines = await description.evaluate((element) => {
    const styles = window.getComputedStyle(element);
    return Math.round(
      element.getBoundingClientRect().height / Number.parseFloat(styles.lineHeight),
    );
  });

  expect(titleMetrics.fontSize).toBeLessThanOrEqual((viewport?.width ?? 0) >= 1024 ? 72 : 40);
  expect(titleMetrics.lines).toBeLessThanOrEqual((viewport?.width ?? 0) >= 1024 ? 2 : 4);
  expect(descriptionLines).toBeLessThanOrEqual(2);

  if ((viewport?.width ?? 0) >= 1024) {
    const heroHeight = (await hero.boundingBox())?.height ?? 0;
    const viewportHeight = viewport?.height ?? 1;

    expect(heroHeight).toBeGreaterThanOrEqual(620);
    expect(heroHeight / viewportHeight).toBeGreaterThanOrEqual(0.78);
    expect(heroHeight / viewportHeight).toBeLessThanOrEqual(0.88);
  }
});

test("home availability adapts without compressing mobile fields", async (
  { page },
  testInfo,
) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const viewportWidth = testInfo.project.use.viewport?.width ?? 0;

  if (viewportWidth >= 1024) {
    const availability = page.getByRole("form", { name: "Consultar disponibilidad" });

    await expect(availability).toBeVisible();
    await expect(availability.getByLabel("Sede")).toBeVisible();
    await expect(availability.getByLabel("Entrada")).toBeVisible();
    await expect(availability.getByLabel("Salida")).toBeVisible();
    await expect(availability.getByLabel("Huéspedes")).toHaveValue("2");
    return;
  }

  const compactTrigger = page
    .getByRole("main")
    .getByRole("button", { name: "Consultar estancia" });
  await expect(compactTrigger).toBeVisible();
  await compactTrigger.click();
  await expect(page.getByRole("dialog", { name: "¿Cuándo quieres venir?" })).toBeVisible();
});

test("header gains a translucent surface after scrolling", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1366", "Single scroll-state check");

  await page.goto("/", { waitUntil: "domcontentloaded" });
  const header = page.locator("header");
  await expect(header).toHaveAttribute("data-scrolled", "false");

  await page.evaluate(() => window.scrollTo(0, 700));
  await expect(header).toHaveAttribute("data-scrolled", "true");
});

test("unknown property renders the route not-found state", async ({ page }) => {
  const response = await page.goto("/sedes/no-existe", {
    waitUntil: "domcontentloaded",
  });

  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Este capítulo todavía no existe." }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver todas las sedes" })).toHaveAttribute(
    "href",
    "/sedes",
  );
  await expectNoHorizontalOverflow(page);
});

test("mobile menu and booking use separate accessible dialogs", async (
  { page },
  testInfo,
) => {
  const viewportWidth = testInfo.project.use.viewport?.width ?? Number.POSITIVE_INFINITY;
  test.skip(viewportWidth > 430, "Mobile overlay check");

  await page.goto("/sedes", { waitUntil: "domcontentloaded" });
  const menuButton = page.getByRole("button", { name: "Abrir menú" });
  await expect(menuButton).toBeEnabled();
  await menuButton.click();

  const menu = page.getByRole("dialog", { name: "Casa Raíz" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: "Sedes" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(menu.getByRole("link", { name: "Habitaciones" })).not.toHaveAttribute(
    "aria-current",
    "page",
  );

  await menu.getByRole("button", { name: "Reservar" }).click();

  const booking = page.getByRole("dialog", { name: "¿Cuándo quieres venir?" });
  await expect(menu).toBeHidden();
  await expect(booking).toBeVisible();
  await expect(booking.getByLabel("Sede")).toHaveValue("");
  await expect(booking.getByRole("button", { name: "Cerrar disponibilidad" })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(booking).toBeHidden();
});

test("property inquiry opens with the current property selected", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "mobile-375", "Single contextual-flow check");

  await page.goto("/sedes/casa-raiz-centro", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Consultar esta sede" }).click();

  const booking = page.getByRole("dialog", { name: "¿Cuándo quieres venir?" });
  await expect(booking.getByLabel("Sede")).toHaveValue("casa-raiz-centro");
});

test("booking query prefills the inquiry and invalid submission focuses the first field", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop-1280", "Single form-flow check");

  await page.goto(
    "/reservar?sede=casa-raiz-centro&entrada=2030-08-14&salida=2030-08-17&huespedes=2&habitacion=private-room",
    { waitUntil: "domcontentloaded" },
  );
  const inquiryForm = page.locator("form.inquiry-form");

  await expect(inquiryForm.getByLabel("Sede")).toHaveValue("casa-raiz-centro");
  await expect(inquiryForm.getByLabel("Tipo de habitación")).toHaveValue("private-room");
  await expect(inquiryForm.getByLabel("Fecha de entrada")).toHaveValue("2030-08-14");
  await expect(inquiryForm.getByLabel("Fecha de salida")).toHaveValue("2030-08-17");
  await expect(inquiryForm.getByLabel("Cantidad de huéspedes")).toHaveValue("2");

  const submitButton = inquiryForm.getByRole("button", {
    name: "Enviar consulta por WhatsApp",
  });
  await expect(submitButton).toBeEnabled();
  await submitButton.click();
  await expect(inquiryForm.getByRole("alert")).toHaveText(
    "Revisa los campos señalados para continuar.",
  );
  await expect(inquiryForm.getByLabel("Nombre completo")).toBeFocused();
});

test("valid inquiry prepares an encoded WhatsApp handoff", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-1280", "Single WhatsApp-flow check");

  await page.addInitScript(() => {
    const testWindow = window as Window & { __openedWhatsApp?: string };
    window.open = (url) => {
      testWindow.__openedWhatsApp = String(url);
      return null;
    };
  });
  await page.goto("/reservar", { waitUntil: "domcontentloaded" });
  const inquiryForm = page.locator("form.inquiry-form");

  await inquiryForm.getByLabel("Sede").selectOption("casa-raiz-centro");
  await inquiryForm.getByLabel("Tipo de habitación").selectOption("private-room");
  await inquiryForm.getByLabel("Fecha de entrada").fill("2030-08-14");
  await inquiryForm.getByLabel("Fecha de salida").fill("2030-08-17");
  await inquiryForm.getByLabel("Cantidad de huéspedes").selectOption("2");
  await inquiryForm.getByLabel("Nombre completo").fill("Andrea Pérez");
  await inquiryForm.getByLabel("Teléfono con código de país").fill("+34 612 345 678");
  await inquiryForm.getByLabel("Correo electrónico (opcional)").fill("andrea@example.com");
  await inquiryForm
    .getByLabel("Mensaje (opcional)")
    .fill("Preferimos una habitación tranquila.");
  await inquiryForm.getByRole("checkbox").check();
  await inquiryForm.getByRole("button", { name: "Enviar consulta por WhatsApp" }).click();

  await expect(page.getByRole("status")).toContainText(
    "La consulta está lista para continuar en WhatsApp.",
  );
  const openedUrl = await page.evaluate(
    () => (window as Window & { __openedWhatsApp?: string }).__openedWhatsApp,
  );
  expect(openedUrl).toContain("https://wa.me/15550102345?text=");
  expect(decodeURIComponent(openedUrl ?? "")).toContain(
    "Esta es una consulta; todavía no confirma una reserva.",
  );
});

test("primary mobile controls meet the 44px touch target", async ({ page }, testInfo) => {
  const viewportWidth = testInfo.project.use.viewport?.width ?? Number.POSITIVE_INFINITY;
  test.skip(viewportWidth > 430, "Mobile target check");

  await page.goto("/", { waitUntil: "domcontentloaded" });
  const controls = [
    page.getByRole("main").getByRole("button", { name: "Consultar estancia" }),
    page.getByRole("button", { name: "Abrir menú" }),
  ];

  for (const control of controls) {
    const box = await control.boundingBox();
    expect(box).not.toBeNull();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
  }
});

test("admin dashboard remains available without horizontal overflow", async ({ page }) => {
  const response = await page.goto("/admin", { waitUntil: "domcontentloaded" });

  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: "Buenos días, equipo" }),
  ).toBeVisible();
  await expect(page.getByLabel("Sede activa")).toBeVisible();
  await expect(page.getByText("Ocupación de la casa")).toBeVisible();
  await expectNoHorizontalOverflow(page);
});
