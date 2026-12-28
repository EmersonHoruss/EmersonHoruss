import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;

/**
 * End-to-end tests run against the production build (`vite preview`),
 * served under the same base path as GitHub Pages.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}/EmersonHoruss/`,
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] }, testIgnore: /mobile\.spec/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /mobile\.spec/ },
  ],
  webServer: {
    // CI builds in an earlier step; locally, build first so tests always see the current code.
    command: `${process.env.CI ? "" : "npm run build && "}npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/EmersonHoruss/`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    env: { VITE_WEB3FORMS_KEY: "test-key" }, // never a real one: the tests also fake the service
  },
});
