import { expect, test } from "@playwright/test"
import { MODES, openStory, PALETTES, settle, stories } from "./stories.js"

const EXAMPLE = "layouts-app-shell--home"

for (const mode of MODES) {
  for (const { id, name } of stories) {
    test(`${name}, ${mode}`, async ({ page }) => {
      await openStory(page, id, { mode })
      await settle(page)
      await expect(page).toHaveScreenshot(`${id}-${mode}.png`)
    })
  }

  for (const palette of PALETTES.slice(1)) {
    test(`Example page in ${palette}, ${mode}`, async ({ page }) => {
      await openStory(page, EXAMPLE, { palette, mode })
      await settle(page)
      await expect(page).toHaveScreenshot(`${EXAMPLE}-${palette}-${mode}.png`)
    })
  }
}
