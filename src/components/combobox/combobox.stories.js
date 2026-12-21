// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
//
// The Interactive story runs the real behaviour from combobox.js. The
// other stories are static snapshots of each state, for design review.
import combobox from "./combobox.html?raw"
import { initCombobox } from "./combobox.js"

const toElement = () => {
  const template = document.createElement("template")
  template.innerHTML = combobox.trim()
  return template.content.firstElementChild
}

const render = ({ state, value, disabled }) => {
  const el = toElement()
  const input = el.querySelector(".combobox__input")
  const popup = el.querySelector(".combobox__popup")
  const listbox = el.querySelector(".combobox__listbox")
  const empty = el.querySelector(".combobox__empty")

  // Set the attribute (not the property) so it shows in "Show code"
  if (value) input.setAttribute("value", value)

  if (disabled) input.setAttribute("disabled", "")

  if (state !== "closed") {
    input.setAttribute("aria-expanded", "true")
    popup.removeAttribute("hidden")
  }

  if (state === "open") {
    // Highlight an option, as the arrow keys would
    const option = listbox.querySelector("#combobox-option-3")
    option.classList.add("combobox__option--active")
    input.setAttribute("aria-activedescendant", option.id)
  }

  if (state === "empty") {
    listbox.setAttribute("hidden", "")
    empty.removeAttribute("hidden")
  }

  return el.outerHTML
}

export default {
  title: "Components/Forms/Combobox",
  tags: ["autodocs"],
  render,
  // Room for the open list, which sits outside the input's own height.
  // Static stories return HTML strings; Interactive returns a live
  // element (so its listeners survive), which must be appended, not
  // turned into a string.
  decorators: [
    (story) => {
      const wrapper = document.createElement("div")
      wrapper.style.minHeight = "20rem"
      const content = story()
      if (typeof content === "string") wrapper.innerHTML = content
      else wrapper.append(content)
      return wrapper
    },
  ],
  parameters: {
    docs: { source: { excludeDecorators: true } },
  },
  argTypes: {
    state: {
      control: {
        type: "inline-radio",
        labels: { open: "Open", closed: "Closed", empty: "No results" },
      },
      options: ["open", "closed", "empty"],
    },
    value: {
      description: "Text typed into the input.",
      control: "text",
    },
    disabled: { control: "boolean" },
  },
  args: {
    state: "open",
    value: "",
    disabled: false,
  },
}

export const Interactive = {
  render: () => {
    const el = toElement()
    initCombobox(el)
    return el
  },
  argTypes: {
    state: { table: { disable: true } },
    value: { table: { disable: true } },
    disabled: { table: { disable: true } },
  },
}

export const Open = {}

export const Closed = {
  args: { state: "closed" },
}

export const NoResults = {
  args: { state: "empty", value: "Zzz" },
}

export const Disabled = {
  args: { state: "closed", disabled: true },
}
