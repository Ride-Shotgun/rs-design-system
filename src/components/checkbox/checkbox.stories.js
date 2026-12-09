// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import checkbox from "./checkbox.html?raw"

const render = ({ label, checked, error }) => {
  const template = document.createElement("template")
  template.innerHTML = checkbox.trim()
  const el = template.content.firstElementChild
  const input = el.querySelector(".checkbox__input")

  el.querySelector(".checkbox__label").textContent = label
  // Set the attribute (not the property) so it shows in "Show code"
  if (checked) input.setAttribute("checked", "")
  if (error) {
    el.classList.add("checkbox--error")
    input.setAttribute("aria-invalid", "true")
  }

  return el.outerHTML
}

export default {
  title: "Components/Forms/Checkbox",
  tags: ["autodocs"],
  render,
  argTypes: {
    label: { control: "text" },
    checked: { control: "boolean" },
    error: { control: "boolean" },
  },
  args: {
    label: "Checkbox label",
    checked: false,
    error: false,
  },
}

export const Default = {}

export const Checked = {
  args: { checked: true },
}

// Not named Error, which would shadow the global Error constructor
export const WithError = {
  args: { error: true },
}
