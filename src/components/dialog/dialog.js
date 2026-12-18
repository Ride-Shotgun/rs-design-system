/**
 * Fills two gaps for browsers that don't have them yet; in the others it adds
 * nothing. Works for Dialog, Drawer and Confirmation.
 *
 *   - command="show-modal" / "close" on buttons with commandfor
 *   - closedby="any", which closes on a click outside the dialog
 *
 *   import { initDialogs } from "rs-design-system"
 *   initDialogs()
 *
 * Returns a function that removes the listeners again.
 */

export function initDialog(dialog) {
  const controller = new AbortController()
  const { signal } = controller

  if (!("commandForElement" in HTMLButtonElement.prototype)) {
    document.addEventListener(
      "click",
      (event) => {
        const button = event.target.closest("button[commandfor]")
        if (button?.getAttribute("commandfor") !== dialog.id) return

        const command = button.getAttribute("command")
        if (command === "show-modal" && !dialog.open) dialog.showModal()
        if (command === "close") dialog.close(button.value || undefined)
      },
      { signal }
    )
  }

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener(
      "click",
      (event) => {
        if (dialog.getAttribute("closedby") !== "any") return
        if (event.target !== dialog) return

        // A click on the backdrop also reports the dialog as its target
        const box = dialog.getBoundingClientRect()
        const inside =
          event.clientX >= box.left &&
          event.clientX <= box.right &&
          event.clientY >= box.top &&
          event.clientY <= box.bottom
        if (!inside) dialog.close()
      },
      { signal }
    )
  }

  return () => controller.abort()
}

export function initDialogs(scope = document) {
  return [...scope.querySelectorAll("dialog.dialog")].map(initDialog)
}
