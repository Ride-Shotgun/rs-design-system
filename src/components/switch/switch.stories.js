// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import switchHtml from "./switch.html?raw"

const render = ({ label, checked, disabled }) => {
  const template = document.createElement("template")
  template.innerHTML = switchHtml.trim()
  const el = template.content.firstElementChild
  const input = el.querySelector(".switch__input")

  el.querySelector(".switch__label").textContent = label
  // Set the attribute (not the property) so it shows in "Show code"
  if (checked) input.setAttribute("checked", "")
  if (disabled) input.setAttribute("disabled", "")

  return el.outerHTML
}

export default {
  title: "Components/Forms/Switch",
  tags: ["autodocs"],
  render,
  argTypes: {
    label: { control: "text" },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Email notifications",
    checked: false,
    disabled: false,
  },
}

export const Off = {}

export const On = {
  args: { checked: true },
}

export const Disabled = {
  args: { disabled: true },
}

export const DisabledOn = {
  args: { checked: true, disabled: true },
}
