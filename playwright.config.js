import { defineConfig, devices } from "@playwright/test"

/**
 * Tests run against Storybook, which starts by itself if it isn't running.
 *
 *   npm test                     accessibility, behaviour and preferences
 *   npm run test:visual          screenshots, compared with the saved ones
 *   npm run test:visual:update   save new ones after a change you meant
 *
 * The first time, get the browsers: npx playwright install
 */
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: "http://localhost:6006",
    trace: "retain-on-failure",
  },

  webServer: {
    command: "npm run storybook -- --ci",
    url: "http://localhost:6006/index.json",
    reuseExistingServer: true,
    timeout: 120_000,
  },

  projects: [
    {
      name: "accessibility",
      testMatch: "accessibility.spec.js",
      use: devices["Desktop Chrome"],
    },
    {
      name: "preferences",
      testMatch: "preferences.spec.js",
      use: devices["Desktop Chrome"],
    },
    ...["Chrome", "Firefox", "Safari"].map((browser) => ({
      name: `behaviour-${browser.toLowerCase()}`,
      testMatch: "behaviour.spec.js",
      use: devices[`Desktop ${browser}`],
    })),
    {
      name: "visual",
      testMatch: "visual.spec.js",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 800, height: 520 },
      },
    },
  ],

  // Text is drawn differently on each system, so each has its own pictures
  snapshotPathTemplate: "tests/screenshots/{platform}/{arg}{ext}",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.005 } },
})
