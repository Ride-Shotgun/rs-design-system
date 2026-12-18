/**
 * Asks before doing something that's hard to undo. Opens a small dialog and
 * resolves to true or false:
 *
 *   import { confirmAction } from "rs-design-system"
 *
 *   const confirmed = await confirmAction({
 *     title: "Delete “Spring campaign”?",
 *     description: "Its 20 shots will be deleted. This can't be undone.",
 *     confirmLabel: "Delete project",
 *     danger: true,
 *   })
 *
 * Name the action on the button ("Delete project", not "OK"). Focus starts on
 * Cancel, so pressing Enter by habit does no harm; Escape also cancels.
 * Everything is added as text, so names typed by people are safe to pass in.
 */

import markup from "./confirmation.html?raw"

let count = 0

export function confirmAction({
  title,
  description = "",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  danger = false,
}) {
  const template = document.createElement("template")
  template.innerHTML = markup.trim()
  const dialog = template.content.firstElementChild
  const heading = dialog.querySelector(".dialog__title")
  const text = dialog.querySelector(".dialog__header p")
  const [cancel, confirm] = dialog.querySelectorAll("button")

  count += 1
  dialog.id = `rs-confirmation-${count}`
  heading.id = `${dialog.id}-title`
  text.id = `${dialog.id}-text`
  dialog.setAttribute("aria-labelledby", heading.id)
  dialog.setAttribute("aria-describedby", text.id)

  heading.textContent = title
  cancel.textContent = cancelLabel
  confirm.textContent = confirmLabel
  if (!danger) confirm.classList.replace("btn--danger", "btn--primary")
  if (description) {
    text.textContent = description
  } else {
    text.remove()
    dialog.removeAttribute("aria-describedby")
  }

  document.body.append(dialog)
  dialog.showModal()

  return new Promise((resolve) => {
    dialog.addEventListener(
      "close",
      async () => {
        resolve(dialog.returnValue === "confirm")
        // Let it fade out before it goes
        await Promise.allSettled(
          dialog.getAnimations().map((animation) => animation.finished)
        )
        dialog.remove()
      },
      { once: true }
    )
  })
}
