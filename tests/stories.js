import { readdirSync, readFileSync } from "node:fs"
import { expect } from "@playwright/test"
import { storyNameFromExport, toId } from "storybook/internal/csf"
import themes from "../tokens/themes.json" with { type: "json" }

export const PALETTES = ["brand", ...Object.keys(themes)]
export const MODES = ["light", "dark"]

/**
 * Every story, read from the files: tests have to be listed before Storybook
 * has started. accessibility.spec.js checks that none is missing.
 */
export const stories = readdirSync("src", { recursive: true })
  .filter((file) => file.endsWith(".stories.js"))
  .flatMap((file) => {
    const source = readFileSync(`src/${file}`, "utf8")
    const title = source.match(
      /title: "((?:Foundations|Components|Patterns|Layouts)\/[^"]+)"/
    )[1]
    return [...source.matchAll(/^export const (\w+)/gm)].map(([, name]) => ({
      id: toId(title, storyNameFromExport(name)),
      name: `${title}/${name}`,
    }))
  })

/** Opens one story on its own, and waits until it has finished. */
export const openStory = async (
  page,
  id,
  { mode = "light", palette = "brand", glass = "on" } = {}
) => {
  await page.goto(
    `/iframe.html?viewMode=story&id=${id}&globals=theme:${mode};palette:${palette};glass:${glass}`
  )
  // Storybook's own sign that the story, and its play function, are done
  await page.waitForFunction(() =>
    ["completed", "finished", "errored"].includes(
      window.__STORYBOOK_PREVIEW__?.currentRender?.phase
    )
  )
  await expect(page.locator("body")).toHaveClass(/sb-show-main/)
  await page.evaluate(() => document.fonts.ready)
}

/** Waits until nothing is on its way somewhere. Loops don't count. */
export const settle = (page) =>
  page.waitForFunction(() =>
    document
      .getAnimations()
      .every(
        (animation) =>
          animation.playState !== "running" ||
          animation.timeline !== document.timeline ||
          animation.effect.getComputedTiming().endTime === Infinity
      )
  )
