// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
//
// Shown on a <label>. For a fieldset, put the same class on its <legend>
// (see Patterns/Checkbox Group).
import formLabel from "./form-label.html?raw"

const render = ({ label, required }) => {
  const template = document.createElement("template")
  template.innerHTML = formLabel.trim()
  const el = template.content.firstElementChild

  el.textContent = label
  if (required) el.classList.add("form-label--required")

  return el.outerHTML
}

export default {
  title: "Components/Forms/Form Label",
  tags: ["autodocs"],
  render,
  argTypes: {
    label: { control: "text" },
    required: { control: "boolean" },
  },
  args: {
    label: "Field label",
    required: false,
  },
}

export const Default = {}

export const Required = {
  args: { required: true },
}
