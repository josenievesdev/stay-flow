import { defineConfig, devices } from "@playwright/test";

const viewports = [
  { name: "mobile-320", width: 320, height: 568, isMobile: true },
  { name: "mobile-360", width: 360, height: 800, isMobile: true },
  { name: "mobile-375", width: 375, height: 812, isMobile: true },
  { name: "mobile-390", width: 390, height: 844, isMobile: true },
  { name: "mobile-430", width: 430, height: 932, isMobile: true },
  { name: "tablet-768", width: 768, height: 1024, isMobile: false },
  { name: "tablet-1024", width: 1024, height: 768, isMobile: false },
  { name: "desktop-1280", width: 1280, height: 720, isMobile: false },
  { name: "desktop-1366", width: 1366, height: 768, isMobile: false },
  { name: "desktop-1440", width: 1440, height: 900, isMobile: false },
] as const;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: viewports.map(({ name, width, height, isMobile }) => ({
    name,
    use: {
      ...devices["Desktop Chrome"],
      viewport: { width, height },
      isMobile,
      hasTouch: isMobile,
    },
  })),
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
