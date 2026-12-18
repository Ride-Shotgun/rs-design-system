/**
 * Applies the light or dark choice and the colour theme to the whole page.
 *
 *   import { initThemePickers } from "rs-design-system"
 *   initThemePickers()
 *
 * On <html> it sets data-theme (light or dark), data-palette, and
 * data-appearance with the choice itself: light, dark or system. While that's
 * "system", the page follows the computer when it changes.
 *
 * The choice is remembered in this browser and shared between its tabs. To
 * keep it on the person's account instead, add data-remember="false" to the
 * panel, write the three attributes on the server, and save what the bubbling
 * "theme-picker:change" event brings: { appearance, palette } in
 * event.detail.
 *
 * Returns a function that removes the listeners again.
 */

const STORE = "rs-theme"

const readSaved = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE)) ?? {}
  } catch {
    return {}
  }
}

export function initThemePicker(root) {
  const page = document.documentElement
  const remember = root.dataset.remember !== "false"
  const prefersDark = matchMedia("(prefers-color-scheme: dark)")
  const controller = new AbortController()
  const { signal } = controller

  const radios = (name) => [...root.querySelectorAll(`[data-choice="${name}"]`)]
  const chosen = (name) => radios(name).find((radio) => radio.checked)?.value
  const choose = (name, value) => {
    const radio = radios(name).find((option) => option.value === value)
    if (radio) radio.checked = true
  }

  const followComputer = () => {
    page.dataset.theme = prefersDark.matches ? "dark" : "light"
  }

  const apply = () => {
    const appearance = chosen("appearance") ?? "system"
    const palette = chosen("palette") ?? "brand"
    page.dataset.appearance = appearance
    page.dataset.palette = palette
    if (appearance === "system") followComputer()
    else page.dataset.theme = appearance
    return { appearance, palette }
  }

  // What was saved, or else what the page shows already
  const restore = () => {
    const saved = remember ? readSaved() : {}
    const { appearance, theme, palette } = page.dataset
    choose("appearance", saved.appearance ?? appearance ?? theme ?? "system")
    choose("palette", saved.palette ?? palette ?? "brand")
    if (remember) apply()
  }

  root.addEventListener(
    "change",
    () => {
      const detail = apply()
      if (remember) {
        try {
          localStorage.setItem(STORE, JSON.stringify(detail))
        } catch {
          // Storage is off or full: the choice lasts until the page closes
        }
      }
      root.dispatchEvent(
        new CustomEvent("theme-picker:change", { bubbles: true, detail })
      )
    },
    { signal }
  )
  // Goes by the page, not by this panel's own choices: there can be another
  // panel, or this one may be gone from the page already
  prefersDark.addEventListener(
    "change",
    () => {
      if (page.dataset.appearance === "system") followComputer()
    },
    { signal }
  )
  // Chosen in another tab
  window.addEventListener(
    "storage",
    ({ key }) => {
      if (remember && key === STORE) restore()
    },
    { signal }
  )

  restore()
  return () => controller.abort()
}

export function initThemePickers(scope = document) {
  return [...scope.querySelectorAll(".theme-picker")].map(initThemePicker)
}
