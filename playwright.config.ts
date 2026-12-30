import { defineConfig, devices } from "@playwright/test";

const localUrl = "http://localhost:3100";
// Set BASE_URL to test a deployed site instead of a local production build.
const deployedUrl = process.env.BASE_URL;

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: deployedUrl ?? localUrl,
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "android", use: devices["Pixel 7"] },
    // The iPhone profile runs on WebKit, the engine behind Safari.
    { name: "iphone", use: devices["iPhone 15"] },
  ],
  webServer: deployedUrl
    ? undefined
    : {
        command: "pnpm run build && pnpm exec next start -p 3100",
        url: localUrl,
        timeout: 120_000,
      },
});
