/**
 * Tabs, as described in the WAI-ARIA Authoring Practices.
 *
 *   import { initTabs } from "rs-design-system"
 *   initTabs()
 *
 * Keyboard: Left / Right move between tabs and show them, Home / End go to
 * the first / last, Tab moves on to the panel.
 *
 * Showing a tab fires a bubbling "tabs:change" event with { id } (the tab's
 * id) in event.detail. initTab returns a function that removes the listeners.
 */

export function initTab(root) {
  const list = root.querySelector('[role="tablist"]')
  const tabs = [...list.querySelectorAll('[role="tab"]')]
  const controller = new AbortController()
  const { signal } = controller

  const select = (tab) => {
    if (tab.getAttribute("aria-selected") === "true") return

    tabs.forEach((item) => {
      const isSelected = item === tab
      item.setAttribute("aria-selected", String(isSelected))
      item.tabIndex = isSelected ? 0 : -1
      root.querySelector(
        `#${CSS.escape(item.getAttribute("aria-controls"))}`
      ).hidden = !isSelected
    })
    tab.scrollIntoView({ block: "nearest", inline: "nearest" })

    root.dispatchEvent(
      new CustomEvent("tabs:change", { bubbles: true, detail: { id: tab.id } })
    )
  }

  list.addEventListener(
    "click",
    (event) => {
      const tab = event.target.closest('[role="tab"]')
      if (tab) select(tab)
    },
    { signal }
  )

  list.addEventListener(
    "keydown",
    (event) => {
      const index = tabs.indexOf(event.target)
      const forward = getComputedStyle(list).direction === "rtl" ? -1 : 1
      const next = {
        ArrowRight: index + forward,
        ArrowLeft: index - forward,
        Home: 0,
        End: tabs.length - 1,
      }[event.key]
      if (index === -1 || next === undefined) return

      event.preventDefault()
      const tab = tabs.at(next % tabs.length)
      tab.focus()
      select(tab)
    },
    { signal }
  )

  return () => controller.abort()
}

export function initTabs(scope = document) {
  return [...scope.querySelectorAll(".tabs")].map(initTab)
}
