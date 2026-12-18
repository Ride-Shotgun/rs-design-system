import { expect, test } from "@playwright/test"
import { openStory, stories } from "./stories.js"

const TOOLBAR = "components-layout-toolbar--default"

test.describe("less motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } })

  for (const { id, name } of stories) {
    test(`${name} stands still`, async ({ page }) => {
      await openStory(page, id)
      const moving = await page.evaluate(() =>
        document
          .getAnimations()
          .filter(
            (animation) =>
              animation.timeline === document.timeline &&
              animation.playState === "running" &&
              animation.effect.getComputedTiming().endTime > 0
          )
          .map(
            ({ animationName, transitionProperty, effect }) =>
              `${animationName ?? transitionProperty} on ${effect.target.className}`
          )
      )
      expect(moving).toEqual([])
    })
  }
})

// How much shows through: 1 is solid
const opacityOf = (locator) =>
  locator.evaluate((element) => {
    const context = document.createElement("canvas").getContext("2d")
    context.fillStyle = getComputedStyle(element).backgroundColor
    context.fillRect(0, 0, 1, 1)
    return context.getImageData(0, 0, 1, 1).data[3] / 255
  })

test.describe("glass", () => {
  test("lets what's behind it through", async ({ page }) => {
    await openStory(page, TOOLBAR)
    const toolbar = page.locator(".toolbar")
    expect(await opacityOf(toolbar)).toBeLessThan(0.8)
    await expect(toolbar).toHaveCSS("backdrop-filter", /blur\(/)
  })

  test("is solid when people ask for less transparency", async ({ page }) => {
    const client = await page.context().newCDPSession(page)
    await client.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-transparency", value: "reduce" }],
    })
    await openStory(page, TOOLBAR)
    expect(await opacityOf(page.locator(".toolbar"))).toBe(1)
  })

  test("is nearly solid when people ask for more contrast", async ({
    page,
  }) => {
    await page.emulateMedia({ contrast: "more" })
    await openStory(page, TOOLBAR)
    expect(await opacityOf(page.locator(".toolbar"))).toBeGreaterThan(0.9)
  })

  test("can be switched off with data-glass", async ({ page }) => {
    await openStory(page, TOOLBAR, { glass: "off" })
    expect(await opacityOf(page.locator(".toolbar"))).toBe(1)
  })

  test("has an outline in forced colours", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" })
    await openStory(page, TOOLBAR)
    await expect(page.locator(".toolbar")).toHaveCSS("outline-style", "solid")
  })
})
