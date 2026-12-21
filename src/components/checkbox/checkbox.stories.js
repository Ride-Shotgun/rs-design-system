// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import checkbox from "./checkbox.html?raw"

const render = ({ label, checked, error, disabled }) => {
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

  if (disabled) input.setAttribute("disabled", "")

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
    disabled: { control: "boolean" },
  },
  args: {
    label: "Checkbox label",
    checked: false,
    error: false,
    disabled: false,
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

export const Disabled = {
  args: { disabled: true },
}

export const DisabledChecked = {
  args: { checked: true, disabled: true },
}

// Only JavaScript can set this state, so it returns a live element
export const Indeterminate = {
  render: (args) => {
    const template = document.createElement("template")
    template.innerHTML = render(args)
    const el = template.content.firstElementChild
    el.querySelector(".checkbox__input").indeterminate = true
    return el
  },
}
