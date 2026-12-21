// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import textarea from "./textarea.html?raw"

const render = ({ placeholder, value, error, disabled }) => {
  const template = document.createElement("template")
  template.innerHTML = textarea.trim()
  const el = template.content.firstElementChild

  el.setAttribute("placeholder", placeholder)
  // A textarea's value is its text content, so it shows in "Show code"
  el.textContent = value
  if (error) {
    el.classList.add("form-field--error")
    el.setAttribute("aria-invalid", "true")
  }

  if (disabled) el.setAttribute("disabled", "")

  return el.outerHTML
}

export default {
  title: "Components/Forms/Textarea",
  tags: ["autodocs"],
  render,
  argTypes: {
    placeholder: { control: "text" },
    value: { control: "text" },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    placeholder: "Placeholder text",
    value: "",
    error: false,
    disabled: false,
  },
}

export const Default = {}

export const Filled = {
  args: {
    value:
      "Entered text that runs over several lines to show the line height and padding.",
  },
}

// Not named Error, which would shadow the global Error constructor
export const WithError = {
  args: { error: true },
}

export const Disabled = {
  args: { disabled: true },
}
