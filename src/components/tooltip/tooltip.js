/**
 * Shows a tooltip while its control is hovered or has keyboard focus.
 *
 *   import { initTooltips } from "rs-design-system"
 *   initTooltips()
 *
 * Follows WCAG 1.4.13: Escape hides it, and it stays while the pointer is on
 * the tooltip itself. Returns a function that removes the listeners again.
 */

const SHOW_DELAY = 400
const HIDE_DELAY = 100

export function initTooltip(root) {
  const bubble = root.querySelector(".tooltip__bubble")
  const controller = new AbortController()
  const { signal } = controller
  let timer

  const set = (visible) => {
    clearTimeout(timer)
    if (bubble.isConnected && bubble.matches(":popover-open") !== visible) {
      bubble.togglePopover(visible)
    }
  }
  const later = (visible, delay) => {
    clearTimeout(timer)
    timer = setTimeout(() => set(visible), delay)
  }

  root.addEventListener(
    "pointerenter",
    (event) => {
      if (event.pointerType === "mouse") later(true, SHOW_DELAY)
    },
    { signal }
  )
  root.addEventListener("pointerleave", () => later(false, HIDE_DELAY), {
    signal,
  })

  root.addEventListener(
    "focusin",
    (event) => {
      if (event.target.matches(":focus-visible")) set(true)
    },
    { signal }
  )
  root.addEventListener("focusout", () => set(false), { signal })

  // Using the control means its name isn't needed any more
  root.addEventListener("pointerdown", () => set(false), { signal })

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") set(false)
    },
    { signal }
  )

  return () => {
    clearTimeout(timer)
    controller.abort()
  }
}

export function initTooltips(scope = document) {
  return [...scope.querySelectorAll(".tooltip")].map(initTooltip)
}
