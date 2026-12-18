/**
 * Shows a toast in the corner of the window.
 *
 *   import { showToast } from "rs-design-system"
 *
 *   showToast({ title: "Project saved" })
 *   showToast({
 *     title: "Project deleted",
 *     variant: "info",
 *     action: { label: "Undo", onClick: () => restore() },
 *   })
 *
 * variant: "success" (default), "info", "warning" or "danger".
 *
 * It goes after `duration` milliseconds (6000), and waits while the pointer
 * or focus is on it. Errors and toasts with an action stay until they're
 * dismissed, so nobody loses the chance to read or use them; pass a duration
 * to change that. Returns a function that dismisses the toast.
 *
 * Everything is added as text, so names typed by people are safe to pass in.
 * While a modal dialog is open the page behind it is inert, toasts included:
 * close the dialog first.
 */

import { glide } from "../../motion.js"
import markup from "./toast.html?raw"

const ICONS = {
  info: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1 5h2v2h-2V7Zm0 4h2v6h-2v-6Z",
  success:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.4 14.6-4.2-4.2L7.8 11l2.8 2.8 5.6-5.6 1.4 1.4-7 7Z",
  warning: "M12 2 1 21h22L12 2Zm-1 8h2v5h-2v-5Zm0 6.5h2v2h-2v-2Z",
  danger:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1 5h2v6h-2V7Zm0 8h2v2h-2v-2Z",
}

let region

const getRegion = () => {
  if (region?.isConnected) return region
  region = document.createElement("section")
  region.className = "toast-region"
  region.setAttribute("popover", "manual")
  region.setAttribute("aria-label", "Notifications")
  region.innerHTML = `<ol class="toast-region__list" aria-live="polite"></ol>`
  document.body.append(region)
  return region
}

export function showToast({
  title,
  description = "",
  variant = "success",
  action,
  duration = action || variant === "danger" ? Infinity : 6000,
}) {
  const host = getRegion()
  const template = document.createElement("template")
  template.innerHTML = markup.trim()
  const toast = template.content.firstElementChild

  toast.classList.replace("toast--success", `toast--${variant}`)
  toast.querySelector(".toast__icon path").setAttribute("d", ICONS[variant])
  toast.querySelector(".toast__title").textContent = title
  if (variant === "danger") toast.setAttribute("role", "alert")

  if (description) {
    const text = document.createElement("p")
    text.textContent = description
    toast.querySelector(".toast__content").append(text)
  }

  let timer
  let dismissed = false

  const dismiss = async () => {
    if (dismissed) return
    dismissed = true
    clearTimeout(timer)
    toast.classList.add("toast--leaving")
    await Promise.allSettled(
      toast.getAnimations().map((animation) => animation.finished)
    )
    glide(host.querySelectorAll(".toast:not(.toast--leaving)"), () =>
      toast.remove()
    )
    if (!host.querySelector(".toast") && host.matches(":popover-open")) {
      host.hidePopover()
    }
  }

  const start = () => {
    clearTimeout(timer)
    if (duration !== Infinity) timer = setTimeout(dismiss, duration)
  }
  const pause = () => clearTimeout(timer)

  if (action) {
    const button = document.createElement("button")
    button.type = "button"
    button.className = "btn btn--sm btn--ghost toast__action"
    button.textContent = action.label
    button.addEventListener("click", () => {
      action.onClick?.()
      dismiss()
    })
    toast.querySelector(".toast__close").before(button)
  }

  toast.querySelector(".toast__close").addEventListener("click", dismiss)
  toast.addEventListener("pointerenter", pause)
  toast.addEventListener("pointerleave", start)
  toast.addEventListener("focusin", pause)
  toast.addEventListener("focusout", start)

  // Show the region again each time, so it's above anything opened since.
  // The toast goes in a moment later: a live region only announces what's
  // added after it's on the page.
  if (host.matches(":popover-open")) host.hidePopover()
  host.showPopover()
  setTimeout(() => {
    if (dismissed) return
    glide(host.querySelectorAll(".toast"), () =>
      host.firstElementChild.append(toast)
    )
    start()
  }, 50)

  return dismiss
}
