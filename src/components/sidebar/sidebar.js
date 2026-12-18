/**
 * Makes the sidebar's toggle button collapse it to icons and back.
 *
 *   import { initSidebars } from "rs-design-system"
 *   initSidebars()
 *
 * While collapsed, each link's name shows as its browser tooltip. Fires a
 * bubbling "sidebar:toggle" event with { collapsed } in event.detail, so the
 * app can remember it. To start collapsed, add .sidebar--collapsed and
 * aria-expanded="false" in the HTML. Returns a function that removes the
 * listener.
 */

const COLLAPSED = "sidebar--collapsed"

export function initSidebar(root) {
  const button = root.querySelector("button[aria-controls][aria-expanded]")
  const controller = new AbortController()

  const nameLinks = () => {
    const collapsed = root.classList.contains(COLLAPSED)
    root.querySelectorAll(".sidebar__link").forEach((link) => {
      const label = link.querySelector(".sidebar__label")
      if (!label) return
      if (collapsed) link.title = label.textContent.trim()
      else link.removeAttribute("title")
    })
  }

  button?.addEventListener(
    "click",
    () => {
      const collapsed = root.classList.toggle(COLLAPSED)
      button.setAttribute("aria-expanded", String(!collapsed))
      nameLinks()
      root.dispatchEvent(
        new CustomEvent("sidebar:toggle", {
          bubbles: true,
          detail: { collapsed },
        })
      )
    },
    { signal: controller.signal }
  )

  nameLinks()
  return () => controller.abort()
}

export function initSidebars(scope = document) {
  return [...scope.querySelectorAll(".sidebar")].map(initSidebar)
}
