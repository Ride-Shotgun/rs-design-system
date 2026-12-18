import { readdirSync, readFileSync } from "node:fs"
import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { MODES, openStory, PALETTES, settle, stories } from "./stories.js"

// WCAG 2.2 AA, which is what the company's tools have to meet
const STANDARD = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]

const findProblems = async (page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(STANDARD)
    // Storybook's own messages, hidden behind the story
    .exclude(".sb-wrapper")
    .analyze()
  // Short enough to read in a failure
  return violations.flatMap(({ id, help, nodes }) =>
    nodes.map(({ target }) => `${id}: ${help} (${target.join(" ")})`)
  )
}

test("tests every story", async ({ request }) => {
  const { entries } = await (await request.get("/index.json")).json()
  const inStorybook = Object.values(entries)
    .filter(({ type }) => type === "story")
    .map(({ id }) => id)
  expect(stories.map(({ id }) => id).sort()).toEqual(inStorybook.sort())
})

const sources = readdirSync("src", { recursive: true })
const docsFiles = sources.filter((file) => /\.mdx?$/.test(file))

test("every component says when to use it", () => {
  const missing = sources
    .filter((file) =>
      /^(components|patterns|layouts).*\.stories\.js$/.test(file)
    )
    .map((file) => file.replace(".stories.js", ".md"))
    .filter((guide) => !docsFiles.includes(guide))
  expect(missing).toEqual([])
})

test("links between pages lead somewhere", async ({ request }) => {
  const { entries } = await (await request.get("/index.json")).json()
  const broken = docsFiles.flatMap((file) =>
    [
      ...readFileSync(`src/${file}`, "utf8").matchAll(
        /\?path=\/docs\/([\w-]+)/g
      ),
    ]
      .filter(([, id]) => !entries[id])
      .map(([, id]) => `${file}: ${id}`)
  )
  expect(broken).toEqual([])
})

for (const { id, name } of stories) {
  for (const mode of MODES) {
    test(`${name}, ${mode}`, async ({ page }) => {
      await openStory(page, id, { mode })
      await settle(page)
      expect(await findProblems(page)).toEqual([])
    })
  }

  // WCAG 1.4.10: no sideways scrolling, which is also 400% zoom on a laptop
  test(`${name}, fits 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await openStory(page, id)
    const width = await page.evaluate(
      () => document.documentElement.scrollWidth
    )
    expect(width).toBeLessThanOrEqual(320)
  })
}

// A whole page, in every colour theme
for (const palette of PALETTES) {
  for (const mode of MODES) {
    test(`Example page in ${palette}, ${mode}`, async ({ page }) => {
      await openStory(page, "layouts-app-shell--home", { palette, mode })
      await settle(page)
      expect(await findProblems(page)).toEqual([])
    })
  }
}
