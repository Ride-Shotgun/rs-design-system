/*
 * Combobox behaviour: an editable combobox with list autocomplete, as
 * described in the WAI-ARIA Authoring Practices. Typing filters the list;
 * the arrow keys move through it; Enter or a click chooses an option.
 *
 * Nothing runs on import. Call it for the comboboxes on a page:
 *
 *   import { initComboboxes } from "rs-design-system"
 *   initComboboxes()
 *
 * or for one element, keeping the returned function to remove the
 * listeners again (for example when the element is removed):
 *
 *   const destroy = initCombobox(element)
 *
 * Keyboard (focus stays in the input throughout):
 *   Down / Up    open the list; move to the next / previous option
 *   Alt + Down   open the list without moving
 *   Enter        choose the highlighted option, or the only one left
 *   Escape       close the list; if already closed, clear the choice
 *   Tab          close the list and move on
 *
 * Choosing an option sets the input's text to the option's label, the
 * hidden .combobox__value input to its data-value (so it's submitted
 * with the form), and fires a bubbling "combobox:change" event with
 * { value, label } in event.detail.
 *
 * Text that isn't an option is never submitted as one: the hidden value is
 * empty while the text differs from the choice. Leaving the field puts the
 * choice back, or clears it if the text was deleted.
 */

const OPTION = '[role="option"]'
const ACTIVE = "combobox__option--active"

export function initCombobox(root) {
  const input = root.querySelector(".combobox__input")
  const popup = root.querySelector(".combobox__popup")
  const listbox = root.querySelector(".combobox__listbox")
  const empty = root.querySelector(".combobox__empty")
  const valueInput = root.querySelector(".combobox__value")
  const options = [...listbox.querySelectorAll(OPTION)]

  const controller = new AbortController()
  const { signal } = controller
  let active = null

  const labelOf = (option) => option.textContent.trim()
  const selected = () =>
    options.find((option) => option.getAttribute("aria-selected") === "true")
  const visible = () => options.filter((option) => !option.hidden)
  const isOpen = () => !popup.hidden

  const setActive = (option) => {
    active?.classList.remove(ACTIVE)
    active = option

    if (option) {
      option.classList.add(ACTIVE)
      input.setAttribute("aria-activedescendant", option.id)
      option.scrollIntoView({ block: "nearest" })
    } else {
      input.removeAttribute("aria-activedescendant")
    }
  }

  // Case-insensitive match anywhere in the label
  const filter = (query) => {
    const text = query.trim().toLowerCase()

    options.forEach((option) => {
      option.hidden =
        text !== "" && !labelOf(option).toLowerCase().includes(text)
    })

    const noResults = visible().length === 0
    listbox.hidden = noResults
    if (empty) empty.hidden = !noResults
    if (active?.hidden) setActive(null)
  }

  const open = () => {
    if (isOpen()) return

    // Show every option when the text is just the current choice
    const current = selected()
    filter(current && input.value === labelOf(current) ? "" : input.value)
    popup.hidden = false
    input.setAttribute("aria-expanded", "true")
  }

  const close = () => {
    popup.hidden = true
    input.setAttribute("aria-expanded", "false")
    setActive(null)
  }

  const textIsChoice = () => {
    const current = selected()
    return input.value === (current ? labelOf(current) : "")
  }

  // Show an option as chosen: its label in the input, its value submitted
  const setChoice = (option) => {
    options.forEach((item) => {
      item.setAttribute("aria-selected", String(item === option))
    })

    input.value = option ? labelOf(option) : ""
    if (valueInput) valueInput.value = option?.dataset.value ?? ""
  }

  const choose = (option) => {
    setChoice(option)
    const value = option?.dataset.value ?? ""
    const label = input.value

    root.dispatchEvent(
      new CustomEvent("combobox:change", {
        bubbles: true,
        detail: { value, label },
      })
    )
  }

  // Wraps from the last option to the first, and back
  const move = (step) => {
    const list = visible()
    if (list.length === 0) return

    const index = list.indexOf(active)
    const next =
      index === -1
        ? step > 0
          ? 0
          : list.length - 1
        : (index + step + list.length) % list.length
    setActive(list[next])
  }

  input.addEventListener(
    "input",
    () => {
      open()
      filter(input.value)
      setActive(null)
      if (valueInput) {
        valueInput.value = textIsChoice()
          ? (selected()?.dataset.value ?? "")
          : ""
      }
    },
    { signal }
  )

  input.addEventListener("click", open, { signal })

  input.addEventListener(
    "keydown",
    (event) => {
      switch (event.key) {
        case "ArrowDown":
          event.preventDefault()
          if (!isOpen()) {
            open()
            if (event.altKey) return
          }
          move(1)
          break

        case "ArrowUp":
          event.preventDefault()
          open()
          move(-1)
          break

        case "Enter":
          // Submit the form only when the text is the choice. Otherwise
          // Enter settles what was typed, or leaves the list open.
          if (isOpen() && (active || !textIsChoice())) {
            event.preventDefault()
            const option =
              active ?? (visible().length === 1 ? visible()[0] : null)
            if (option) {
              choose(option)
              close()
            }
          }
          break

        case "Escape":
          if (isOpen()) {
            event.preventDefault()
            close()
          } else if (input.value) {
            event.preventDefault()
            choose(null)
          }
          break

        case "Tab":
          close()
          break
      }
    },
    { signal }
  )

  // Keep focus in the input when clicking in the list
  popup.addEventListener("mousedown", (event) => event.preventDefault(), {
    signal,
  })

  listbox.addEventListener(
    "click",
    (event) => {
      const option = event.target.closest(OPTION)
      if (!option) return
      choose(option)
      close()
    },
    { signal }
  )

  // Leaving the combobox closes it and settles the text, so it never
  // disagrees with the submitted value
  root.addEventListener(
    "focusout",
    (event) => {
      if (root.contains(event.relatedTarget)) return
      close()
      if (textIsChoice()) return
      if (input.value.trim() === "") choose(null)
      else setChoice(selected())
    },
    { signal }
  )

  // A form reset only restores the input's own text, so put back the first
  // choice too. Listens on the document because the combobox may be moved
  // into a form later; the timeout waits for the browser's own reset.
  document.addEventListener(
    "reset",
    (event) => {
      if (event.target !== input.form) return
      setTimeout(() => {
        setChoice(initial)
        close()
      })
    },
    { signal }
  )

  // Start closed, showing whichever option the markup marks as chosen
  const initial = selected()
  close()
  if (initial) setChoice(initial)

  return () => controller.abort()
}

export function initComboboxes(scope = document) {
  return [...scope.querySelectorAll(".combobox")].map(initCombobox)
}
