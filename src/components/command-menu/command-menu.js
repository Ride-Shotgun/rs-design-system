/**
 * Command menu: filters as you type, and runs what you choose.
 *
 *   import { initCommandMenus } from "rs-design-system"
 *   initCommandMenus()
 *
 *   document.addEventListener("command-menu:select", (event) => {
 *     location.href = event.detail.value
 *   })
 *
 * Ctrl+K or Cmd+K opens and closes it; a button can open it too, with
 * command="show-modal" and commandfor. Down / Up move through the results
 * and wrap round, Enter chooses, Escape closes. Every word typed has to match
 * somewhere in the label or hint, in any order.
 *
 * Choosing fires a bubbling "command-menu:select" event with { value, label }
 * in event.detail; value is the option's data-value. Returns a function that
 * removes the listeners again.
 */

import { initDialog } from "../dialog/dialog.js"

const ACTIVE = "command-menu__option--active"

export function initCommandMenu(dialog) {
  const input = dialog.querySelector(".command-menu__input")
  const list = dialog.querySelector('[role="listbox"]')
  const empty = dialog.querySelector(".command-menu__empty")
  const options = [...dialog.querySelectorAll('[role="option"]')]
  const groups = [...dialog.querySelectorAll('[role="group"]')]
  const destroyDialog = initDialog(dialog)
  const controller = new AbortController()
  const { signal } = controller
  let active

  const visible = () => options.filter((option) => !option.hidden)

  const setActive = (option) => {
    active?.classList.remove(ACTIVE)
    active?.setAttribute("aria-selected", "false")
    active = option
    if (!option) return input.removeAttribute("aria-activedescendant")

    option.classList.add(ACTIVE)
    option.setAttribute("aria-selected", "true")
    input.setAttribute("aria-activedescendant", option.id)
    option.scrollIntoView({ block: "nearest" })
  }

  const filter = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean)
    options.forEach((option) => {
      const text = option.textContent.toLowerCase()
      option.hidden = !words.every((word) => text.includes(word))
    })
    groups.forEach((group) => {
      group.hidden = !group.querySelector('[role="option"]:not([hidden])')
    })

    const results = visible()
    list.hidden = results.length === 0
    empty.hidden = results.length > 0
    empty.textContent = `Nothing found for “${input.value.trim()}”`
    setActive(results[0])
  }

  const choose = (option) => {
    dialog.close()
    dialog.dispatchEvent(
      new CustomEvent("command-menu:select", {
        bubbles: true,
        detail: {
          value: option.dataset.value ?? "",
          label: option
            .querySelector(".command-menu__label")
            .textContent.trim(),
        },
      })
    )
  }

  input.addEventListener("input", filter, { signal })

  input.addEventListener(
    "keydown",
    (event) => {
      const results = visible()
      const index = results.indexOf(active)

      if (event.key === "ArrowDown") {
        setActive(results[(index + 1) % results.length])
      } else if (event.key === "ArrowUp") {
        setActive(results.at(index <= 0 ? -1 : index - 1))
      } else if (event.key === "Enter") {
        if (active) choose(active)
      } else {
        return
      }
      event.preventDefault()
    },
    { signal }
  )

  list.addEventListener(
    "click",
    (event) => {
      const option = event.target.closest('[role="option"]')
      if (option) choose(option)
    },
    { signal }
  )
  list.addEventListener(
    "pointermove",
    (event) => {
      const option = event.target.closest('[role="option"]')
      if (option && option !== active) setActive(option)
    },
    { signal }
  )
  // Keep focus in the field when clicking in the list
  list.addEventListener("mousedown", (event) => event.preventDefault(), {
    signal,
  })

  // Start fresh each time
  dialog.addEventListener(
    "close",
    () => {
      input.value = ""
      filter()
    },
    { signal }
  )

  document.addEventListener(
    "keydown",
    (event) => {
      const isShortcut =
        event.key.toLowerCase() === "k" &&
        (event.ctrlKey || event.metaKey) &&
        !event.shiftKey &&
        !event.altKey
      if (!isShortcut) return

      event.preventDefault()
      if (dialog.open) dialog.close()
      else if (!document.querySelector("dialog:modal")) dialog.showModal()
    },
    { signal }
  )

  filter()
  return () => {
    destroyDialog()
    controller.abort()
  }
}

export function initCommandMenus(scope = document) {
  return [...scope.querySelectorAll("dialog.command-menu")].map(initCommandMenu)
}
