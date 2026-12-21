// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import select from "./select.html?raw"

const render = ({ error, disabled }) => {
  const template = document.createElement("template")
  template.innerHTML = select.trim()
  const el = template.content.firstElementChild

  if (error) {
    const input = el.querySelector(".select__input")
    input.classList.add("form-field--error")
    input.setAttribute("aria-invalid", "true")
  }

  if (disabled) el.querySelector(".select__input").setAttribute("disabled", "")

  return el.outerHTML
}

export default {
  title: "Components/Forms/Select",
  tags: ["autodocs"],
  render,
  argTypes: {
    error: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    error: false,
    disabled: false,
  },
}

export const Default = {}

// Not named Error, which would shadow the global Error constructor
export const WithError = {
  args: { error: true },
}

export const Disabled = {
  args: { disabled: true },
}
