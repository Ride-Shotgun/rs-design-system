// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import textInput from "./text-input.html?raw"

const render = ({ type, placeholder, value, error, disabled }) => {
  const template = document.createElement("template")
  template.innerHTML = textInput.trim()
  const el = template.content.firstElementChild

  el.setAttribute("type", type)
  el.setAttribute("placeholder", placeholder)
  // Set the attribute (not the property) so it shows in "Show code"
  if (value) el.setAttribute("value", value)
  if (error) {
    el.classList.add("form-field--error")
    el.setAttribute("aria-invalid", "true")
  }

  if (disabled) el.setAttribute("disabled", "")

  return el.outerHTML
}

export default {
  title: "Components/Forms/Text Input",
  tags: ["autodocs"],
  render,
  argTypes: {
    type: {
      control: {
        type: "inline-radio",
        labels: { text: "Text", number: "Number" },
      },
      options: ["text", "number"],
    },
    placeholder: { control: "text" },
    value: { control: "text" },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    type: "text",
    placeholder: "Placeholder text",
    value: "",
    error: false,
    disabled: false,
  },
}

export const Default = {}

export const Filled = {
  args: { value: "Entered text" },
}

// Not named Number, which would shadow the global Number constructor
export const NumberInput = {
  args: { type: "number", placeholder: "0" },
}

// Not named Error, which would shadow the global Error constructor
export const WithError = {
  args: { error: true },
}

export const Disabled = {
  args: { disabled: true },
}
