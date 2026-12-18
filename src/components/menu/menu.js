/**
 * Dropdown menu keyboard behaviour, as described in the WAI-ARIA Authoring
 * Practices. Opening, closing on Escape or a click outside, and giving focus
 * back to the button all come from the browser's popover.
 *
 *   import { initMenus } from "rs-design-system"
 *   initMenus()
 *
 * Call it with the element around the button and its menu, or with the popover
 * on its own when several buttons open the same one. It returns a function
 * that removes the listeners again.
 *
 * Keyboard:
 *   Down, Enter, Space   on the button: open and go to the first item
 *   Up                   on the button: open and go to the last item
 *   Down / Up            next / previous item, wrapping round
 *   Home / End           first / last item
 *   A letter             the next item that starts with it
 *   Tab                  close and move on
 *
 * Choosing an item closes the menu and fires a bubbling "menu:select" event
 * with { value, item } in event.detail; value is the item's data-value.
 * role="menuitemcheckbox" items keep the menu open and toggle aria-checked.
 */

const ITEMS = '[role^="menuitem"]'

/** A button with its menu, or a menu on its own */
export const MENUS = ".dropdown, .menu:not(.dropdown .menu)"

export function initMenu(root) {
  const menu = root.matches('[role="menu"]')
    ? root
    : root.querySelector('[role="menu"]')
  const popover = menu.closest("[popover]")
  const buttons = root
    .getRootNode()
    .querySelectorAll(`[popovertarget="${popover.id}"]`)
  const controller = new AbortController()
  const { signal } = controller
  let openAtEnd = false

  const items = () => [...menu.querySelectorAll(ITEMS)]
  const isDisabled = (item) => item.getAttribute("aria-disabled") === "true"

  // Only the button is in the page's tab order
  items().forEach((item) => item.setAttribute("tabindex", "-1"))

  popover.addEventListener(
    "toggle",
    (event) => {
      if (event.newState !== "open") return
      items()
        .at(openAtEnd ? -1 : 0)
        ?.focus()
      openAtEnd = false
    },
    { signal }
  )

  buttons.forEach((button) =>
    button.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
        event.preventDefault()
        openAtEnd = event.key === "ArrowUp"
        if (!popover.matches(":popover-open")) button.click()
      },
      { signal }
    )
  )

  menu.addEventListener(
    "keydown",
    (event) => {
      const list = items()
      const index = list.indexOf(document.activeElement)
      const focus = (item) => {
        event.preventDefault()
        item?.focus()
      }

      switch (event.key) {
        case "ArrowDown":
          return focus(list[(index + 1) % list.length])
        case "ArrowUp":
          return focus(list.at(index <= 0 ? -1 : index - 1))
        case "Home":
          return focus(list[0])
        case "End":
          return focus(list.at(-1))
        case "Tab":
          return popover.hidePopover()
      }

      if (event.key.length === 1 && event.key !== " " && !event.ctrlKey) {
        const letter = event.key.toLowerCase()
        const after = [...list.slice(index + 1), ...list.slice(0, index + 1)]
        const match = after.find((item) =>
          item.textContent.trim().toLowerCase().startsWith(letter)
        )
        if (match) focus(match)
      }
    },
    { signal }
  )

  // One highlight: the pointer moves the same focus as the arrow keys
  menu.addEventListener(
    "pointermove",
    (event) => {
      const item = event.target.closest(ITEMS)
      if (item && item !== document.activeElement) {
        item.focus({ preventScroll: true })
      }
    },
    { signal }
  )

  menu.addEventListener(
    "click",
    (event) => {
      const item = event.target.closest(ITEMS)
      if (!item) return
      if (isDisabled(item)) {
        event.preventDefault()
        return
      }

      if (item.getAttribute("role") === "menuitemcheckbox") {
        const checked = item.getAttribute("aria-checked") === "true"
        item.setAttribute("aria-checked", String(!checked))
      } else {
        popover.hidePopover()
      }

      root.dispatchEvent(
        new CustomEvent("menu:select", {
          bubbles: true,
          detail: { value: item.dataset.value ?? "", item },
        })
      )
    },
    { signal }
  )

  return () => controller.abort()
}

export function initMenus(scope = document) {
  return [...scope.querySelectorAll(MENUS)].map(initMenu)
}
