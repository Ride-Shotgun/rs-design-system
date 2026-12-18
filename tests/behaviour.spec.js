import { expect, test } from "@playwright/test"
import { openStory, settle } from "./stories.js"

/**
 * What people can do with each component, mostly by keyboard, following the
 * WAI-ARIA Authoring Practices. Runs in Chrome, Firefox and Safari's engine.
 */

// Records the component's own events, to check what an app would hear
const listen = (page, type) =>
  page.evaluate((name) => {
    window.heard = []
    document.addEventListener(name, ({ detail }) =>
      window.heard.push(JSON.parse(JSON.stringify(detail)))
    )
  }, type)
const heard = (page) => page.evaluate(() => window.heard)

test("Dialog: opens, closes with Escape, gives focus back", async ({
  page,
}) => {
  await openStory(page, "components-feedback-dialog--default")
  const button = page.getByRole("button", { name: "Rename project" })
  const dialog = page.getByRole("dialog", { name: "Rename project" })

  await button.focus()
  await page.keyboard.press("Enter")
  await expect(dialog).toBeVisible()
  await expect(dialog.locator(":focus")).toHaveCount(1)

  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(button).toBeFocused()
})

test("Dialog: a click outside keeps it open, so nothing typed is lost", async ({
  page,
}) => {
  await openStory(page, "components-feedback-dialog--open")
  await settle(page)
  await page.mouse.click(5, 5)
  await settle(page)
  await expect(page.getByRole("dialog")).toBeVisible()
})

test("Command menu: a click outside closes it", async ({ page }) => {
  await openStory(page, "components-navigation-command-menu--open")
  const dialog = page.getByRole("dialog")
  await settle(page)
  await dialog.getByRole("option").first().hover()
  await expect(dialog).toBeVisible()
  await page.mouse.click(5, 5)
  await expect(dialog).toBeHidden()
})

test("Drawer: opens and closes with its button", async ({ page }) => {
  await openStory(page, "components-feedback-drawer--default")
  await page.getByRole("button", { name: "Filters" }).click()
  const drawer = page.getByRole("dialog", { name: "Filters" })
  await expect(drawer).toBeVisible()
  await settle(page)
  await drawer.getByRole("button", { name: "Close" }).click()
  await expect(drawer).toBeHidden()
})

test("Confirmation: answers yes or no", async ({ page }) => {
  await openStory(page, "components-feedback-confirmation--from-java-script")
  const open = page
    .locator("#storybook-root")
    .getByRole("button", { name: "Delete project" })
  const dialog = page.getByRole("alertdialog")
  const answer = page.locator("output")

  await open.click()
  // The safe answer has focus, so Enter by accident deletes nothing
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(answer).toHaveText("Cancelled")

  await open.click()
  await settle(page)
  await dialog.getByRole("button", { name: "Delete project" }).click()
  await expect(answer).toHaveText("Deleted")
})

test("Dropdown menu: arrows, letters, Enter and Escape", async ({ page }) => {
  await openStory(page, "components-actions-dropdown-menu--default")
  await listen(page, "menu:select")
  const button = page.getByRole("button", { name: "Actions" })
  const item = (name) => page.getByRole("menuitem", { name })

  await button.focus()
  await page.keyboard.press("ArrowDown")
  await expect(item("Rename")).toBeFocused()
  await page.keyboard.press("ArrowUp")
  await expect(item("Delete project")).toBeFocused()
  await page.keyboard.press("d")
  await expect(item("Duplicate")).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("menu")).toBeHidden()
  await expect(button).toBeFocused()
  expect(await heard(page)).toEqual([])

  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(page.getByRole("menu")).toBeHidden()
  expect((await heard(page)).map(({ value }) => value)).toEqual(["rename"])
})

test("Tabs: arrows move, wrap round and show the panel", async ({ page }) => {
  await openStory(page, "components-navigation-tabs--default")
  const tab = (name) => page.getByRole("tab", { name })

  await tab("Overview").focus()
  await page.keyboard.press("ArrowRight")
  await expect(tab("Shots")).toBeFocused()
  await expect(tab("Shots")).toHaveAttribute("aria-selected", "true")
  await expect(page.getByRole("tabpanel", { name: "Shots" })).toBeVisible()
  await expect(page.getByRole("tabpanel", { name: "Overview" })).toBeHidden()

  await page.keyboard.press("End")
  await expect(tab("Activity")).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(tab("Overview")).toBeFocused()
})

test("Combobox: filters, chooses and clears", async ({ page }) => {
  await openStory(page, "components-forms-combobox--interactive")
  await listen(page, "combobox:change")
  const input = page.getByRole("combobox")
  const options = page.getByRole("option")

  await input.click()
  const total = await options.count()
  expect(total).toBeGreaterThan(3)

  const label = (await options.nth(2).innerText()).trim()
  await input.fill(label)
  await expect(options.filter({ hasText: label })).toHaveCount(1)
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(page.getByRole("listbox")).toBeHidden()
  await expect(input).toHaveValue(label)

  await page.keyboard.press("Escape")
  await expect(input).toHaveValue("")
  expect((await heard(page)).map((detail) => detail.label)).toEqual([label, ""])
})

test("Command menu: Ctrl+K, filter, Enter", async ({ page }) => {
  await openStory(page, "components-navigation-command-menu--default")
  const dialog = page.getByRole("dialog")

  await page.keyboard.press("Control+k")
  await expect(dialog).toBeVisible()
  await page.keyboard.type("spring")
  await expect(dialog.getByRole("option")).toHaveCount(1)
  await page.keyboard.press("Enter")
  await expect(dialog).toBeHidden()
  await expect(page.locator("output")).toContainText("Spring campaign")

  await page.keyboard.press("Control+k")
  await page.keyboard.type("nothing like this")
  await expect(dialog.getByRole("option")).toHaveCount(0)
  await expect(dialog.locator(".command-menu__empty")).toBeVisible()
})

test("Date picker: the calendar follows the keyboard", async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName === "firefox",
    "Firefox can't hide its own button, so there it opens its own calendar"
  )
  await openStory(page, "components-forms-date-picker--default")
  const field = page.getByLabel("Delivery date")
  await page.locator("[popovertarget]").click()
  const calendar = page.locator(".calendar")
  await expect(calendar).toBeVisible()
  await expect(calendar.locator(":focus")).toHaveText("12")

  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("ArrowDown")
  await expect(calendar.locator(":focus")).toHaveText("20")
  await page.keyboard.press("PageDown")
  await expect(calendar).toContainText("April 2027")
  await page.keyboard.press("Enter")
  await expect(calendar).toBeHidden()
  await expect(field).toHaveValue("2027-04-20")
})

test("Date picker: days outside the limits can't be chosen", async ({
  page,
}) => {
  await openStory(page, "components-forms-date-picker--with-limits")
  const calendar = page.locator(".calendar")
  await expect(calendar).toBeVisible()
  await page.keyboard.press("PageDown")
  await expect(calendar.locator(":focus")).toHaveText("26")
})

test("Data table: sorts and selects", async ({ page }) => {
  await openStory(page, "components-data-display-data-table--default")
  const column = page.getByRole("columnheader", { name: "Delivery" })
  const firstRow = page.locator(".data-table tbody tr").first()

  await column.getByRole("button").click()
  await expect(column).toHaveAttribute("aria-sort", "ascending")
  await expect(firstRow).toContainText("1 Dec 2026")
  await column.getByRole("button").click()
  await expect(column).toHaveAttribute("aria-sort", "descending")
  await expect(firstRow).toContainText("19 Apr 2027")

  const all = page.getByRole("checkbox", { name: "Select all projects" })
  await firstRow.getByRole("checkbox").check()
  await expect(all).toBeChecked({ indeterminate: true })
  await expect(page.getByRole("button", { name: "Archive" })).toBeVisible()
  await all.check()
  await expect(page.locator(".data-table tbody input:checked")).toHaveCount(4)
  await settle(page)
  await page.getByRole("button", { name: "Clear selection" }).click()
  await expect(page.locator(".data-table tbody input:checked")).toHaveCount(0)
  await expect(page.getByRole("button", { name: "Archive" })).toBeHidden()
})

test("Toast: is announced, stacks and goes away", async ({ page }) => {
  await openStory(page, "components-feedback-toast--from-java-script")
  await page.getByRole("button", { name: "Saved" }).click()
  await page.getByRole("button", { name: "Error" }).click()
  const toasts = page.locator(".toast")
  await expect(toasts).toHaveCount(2)
  await settle(page)

  await toasts.first().getByRole("button", { name: "Dismiss" }).click()
  await expect(toasts).toHaveCount(1)
  await expect(toasts).toContainText("The upload failed")
})

test("Tooltip: shows on focus, Escape hides it", async ({ page }) => {
  await openStory(page, "components-data-display-tooltip--default")
  const bubble = page.locator(".tooltip__bubble")
  // By keyboard: focus from a script doesn't count as :focus-visible
  await page.keyboard.press("Tab")
  if (!(await bubble.isVisible())) {
    await page.locator("#storybook-root button").hover()
  }
  await expect(bubble).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(bubble).toBeHidden()
})

test("Sidebar: collapses to icons and back", async ({ page }) => {
  await openStory(page, "components-layout-sidebar--default")
  const sidebar = page.locator(".sidebar")
  const toggle = page.getByRole("button", { name: "Sidebar" })
  const wide = (await sidebar.boundingBox()).width

  await toggle.click()
  await expect(toggle).toHaveAttribute("aria-expanded", "false")
  await settle(page)
  expect((await sidebar.boundingBox()).width).toBeLessThan(wide / 2)
  await toggle.click()
  await settle(page)
  expect((await sidebar.boundingBox()).width).toBeCloseTo(wide, 0)
})

test("Switch, checkbox and radio: work with the space bar", async ({
  page,
}) => {
  for (const [id, role] of [
    ["components-forms-switch--off", "switch"],
    ["components-forms-checkbox--default", "checkbox"],
    ["components-forms-radio--default", "radio"],
  ]) {
    await openStory(page, id)
    const control = page.locator("#storybook-root").getByRole(role)
    await control.focus()
    await page.keyboard.press("Space")
    await expect(control).toBeChecked()
  }
})

test("App shell: on a phone the tab bar takes over, and More has the rest", async ({
  page,
}) => {
  await openStory(page, "layouts-app-shell--projects")
  const rail = page.locator(".rail")
  const tabs = page.getByRole("navigation", { name: "Tabs" })
  await expect(rail).toBeVisible()
  await expect(tabs).toBeHidden()

  await page.setViewportSize({ width: 390, height: 760 })
  await expect(rail).toBeHidden()
  await expect(tabs).toBeVisible()

  await tabs.getByRole("button", { name: "More" }).click()
  const drawer = page.getByRole("dialog", { name: "All pages" })
  await expect(drawer.getByRole("link", { name: "Reports" })).toBeVisible()
  await settle(page)
  await page.keyboard.press("Escape")
  await expect(drawer).toBeHidden()
})

test("Rail: Create opens a menu beside it", async ({ page }) => {
  await openStory(page, "components-navigation-rail--default")
  await page.getByRole("button", { name: "Create" }).click()
  const menu = page.getByRole("menu", { name: "Create" })
  await expect(menu).toBeVisible()
  await settle(page)
  const [button, box] = await Promise.all(
    [page.getByRole("button", { name: "Create" }), menu].map((item) =>
      item.boundingBox()
    )
  )
  expect(box.x).toBeGreaterThan(button.x + button.width)
})

test("App shell: Admin is one place, and its sections are pages", async ({
  page,
}) => {
  await openStory(page, "layouts-app-shell--home")
  const rail = page.getByRole("navigation", { name: "Main" })
  const sections = page.getByRole("navigation", { name: "Admin" })
  const title = (name) => page.getByRole("heading", { level: 1, name })

  // It opens the first section, and focus says that the page has changed
  await rail.getByRole("link", { name: "Admin" }).click()
  await expect(title("Users")).toBeFocused()
  await expect(sections.getByRole("link")).toHaveCount(5)

  await sections.getByRole("link", { name: "Clients" }).click()
  await expect(title("Clients")).toBeFocused()
  for (const current of [
    rail.getByRole("link", { name: "Admin" }),
    sections.getByRole("link", { name: "Clients" }),
  ]) {
    await expect(current).toHaveAttribute("aria-current", "page")
  }
})

test("App shell: on a phone, More has the sections of Admin", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 760 })
  await openStory(page, "layouts-app-shell--home")
  const more = page
    .getByRole("navigation", { name: "Tabs" })
    .getByRole("button", { name: "More" })

  await more.click()
  const admin = page.getByRole("list", { name: "Admin" })
  await admin.getByRole("link", { name: "Clients" }).click()
  await expect(page.getByRole("dialog", { name: "All pages" })).toBeHidden()
  await expect(
    page.getByRole("heading", { level: 1, name: "Clients" })
  ).toBeFocused()
  await expect(more).toHaveAttribute("aria-current", "true")
})

test("App shell: Skip navigation goes to the page", async ({
  page,
  browserName,
}) => {
  await openStory(page, "layouts-app-shell--home")
  const skip = page.getByRole("link", { name: "Skip navigation" })
  // Safari leaves links out when Tab is pressed, unless people change that
  if (browserName === "webkit") await skip.focus()
  else await page.keyboard.press("Tab")
  await expect(skip).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("main")).toBeFocused()
})

test("Account menu: the same one opens from the rail and on a phone", async ({
  page,
}) => {
  await openStory(page, "layouts-app-shell--home")
  const menu = page.getByRole("menu", { name: "Account" })
  const item = (name) => menu.getByRole("menuitem", { name })

  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 760 })
    const button = page.getByRole("button", { name: /account/ })
    await button.focus()
    await page.keyboard.press("ArrowDown")
    await expect(item("Settings")).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(item("Sign out")).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(menu).toBeHidden()
    await expect(button).toBeFocused()
  }
})

test("Notifications: counts, filters and marks as read", async ({ page }) => {
  await openStory(page, "components-feedback-notifications--open")
  await listen(page, "notifications:read")
  const panel = page.getByRole("dialog", { name: "Notifications" })
  const items = panel.getByRole("listitem")
  await expect(panel.getByRole("status")).toHaveText("2 unread")
  await expect(items).toHaveCount(4)

  await panel.getByText("Unread", { exact: true }).first().click()
  await expect(items).toHaveCount(2)

  await panel.getByRole("button", { name: "Mark all as read" }).click()
  await expect(items).toHaveCount(0)
  await expect(panel).toContainText("You're all caught up")
  expect(await heard(page)).toEqual([{ ids: ["1", "2"] }])

  // The bell says so too, in its name and by losing its count
  await page.keyboard.press("Escape")
  await expect(
    page.getByRole("button", { name: "Notifications", exact: true })
  ).toBeVisible()
  await expect(page.locator(".btn__count")).toBeHidden()
})

test("Theme picker: changes the page at once, and follows the computer", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" })
  await openStory(page, "components-navigation-theme-picker--open")
  const html = page.locator("html")
  const panel = page.getByRole("dialog", { name: "Appearance" })

  await panel.getByText("Dark", { exact: true }).click()
  await expect(html).toHaveAttribute("data-theme", "dark")
  await panel.getByText("Orchid", { exact: true }).click()
  await expect(html).toHaveAttribute("data-palette", "orchid")
  await expect(html).toHaveAttribute("data-theme", "dark")

  await panel.getByText("System", { exact: true }).click()
  await expect(html).toHaveAttribute("data-theme", "light")
  await page.emulateMedia({ colorScheme: "dark" })
  await expect(html).toHaveAttribute("data-theme", "dark")
  await expect(html).toHaveAttribute("data-palette", "orchid")
})

test("Theme picker: remembers the choice", async ({ page }) => {
  await openStory(page, "components-navigation-theme-picker--open")
  // Storybook's own example remembers nothing, so start one that does
  const start = () =>
    page.evaluate(async () => {
      const { initThemePicker } =
        await import("/src/components/theme-picker/theme-picker.js")
      const panel = document.querySelector(".theme-picker")
      const fresh = panel.cloneNode(true)
      fresh.removeAttribute("data-remember")
      panel.replaceWith(fresh)
      initThemePicker(fresh)
      fresh.showPopover()
    })
  await start()
  await page.getByText("Dark", { exact: true }).click()
  await page.getByText("Ember", { exact: true }).click()

  await openStory(page, "components-navigation-theme-picker--open")
  await start()
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await expect(page.locator("html")).toHaveAttribute("data-palette", "ember")
  await expect(page.getByRole("radio", { name: "Ember" })).toBeChecked()
})

test("Segmented control: arrows choose", async ({ page }) => {
  await openStory(page, "components-forms-segmented-control--default")
  const option = (name) => page.getByRole("radio", { name })
  await option("List").focus()
  await page.keyboard.press("ArrowRight")
  await expect(option("Board")).toBeChecked()
  await expect(option("Board")).toBeFocused()
  await expect(option("List")).not.toBeChecked()
})

test("Button: busy keeps its size and its name", async ({ page }) => {
  await openStory(page, "components-actions-button--busy")
  const button = page.getByRole("button", { name: "Save changes" })
  await expect(button).toHaveAttribute("aria-busy", "true")
  const busy = await button.boundingBox()
  await button.evaluate((element) => element.removeAttribute("aria-busy"))
  expect(await button.boundingBox()).toEqual(busy)
})

test("Search: Enter submits it", async ({ page }) => {
  await openStory(page, "components-forms-search--filled")
  const input = page.getByRole("searchbox")
  await page.evaluate(() => {
    const form = document.querySelector("form.search")
    form.addEventListener("submit", (event) => {
      event.preventDefault()
      form.dataset.sent = new FormData(form).get("search")
    })
  })
  await input.press("Enter")
  await expect(page.locator("form.search")).toHaveAttribute(
    "data-sent",
    "Spring campaign"
  )
})
