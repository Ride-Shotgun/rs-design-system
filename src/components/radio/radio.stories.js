// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import radio from "./radio.html?raw"

const render = ({ label, checked, disabled }) => {
  const template = document.createElement("template")
  template.innerHTML = radio.trim()
  const el = template.content.firstElementChild

  el.querySelector(".radio__label").textContent = label
  // Set the attribute (not the property) so it shows in "Show code"
  if (checked) el.querySelector(".radio__input").setAttribute("checked", "")

  if (disabled) el.querySelector(".radio__input").setAttribute("disabled", "")

  return el.outerHTML
}

export default {
  title: "Components/Forms/Radio",
  tags: ["autodocs"],
  render,
  argTypes: {
    label: { control: "text" },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Radio label",
    checked: false,
    disabled: false,
  },
}

export const Default = {}

export const Checked = {
  args: { checked: true },
}

export const Disabled = {
  args: { disabled: true },
}

export const DisabledChecked = {
  args: { checked: true, disabled: true },
}
