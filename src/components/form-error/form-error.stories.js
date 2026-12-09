// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import formError from "./form-error.html?raw"
import formHint from "../form-hint/form-hint.html?raw"
import formLabel from "../form-label/form-label.html?raw"
import textInput from "../text-input/text-input.html?raw"

const toElement = (html) => {
  const template = document.createElement("template")
  template.innerHTML = html.trim()
  return template.content.firstElementChild
}

const render = ({ message, withField, withHint }) => {
  const el = toElement(formError)
  el.textContent = message

  if (!withField) return el.outerHTML

  // In context: label, invalid input, optional hint, then the error.
  // aria-describedby lists both, so both are read with the field.
  const label = toElement(formLabel)
  const input = toElement(textInput)
  const hint = withHint ? toElement(formHint) : null
  label.setAttribute("for", input.id)
  input.classList.add("form-field--error")
  input.setAttribute("aria-invalid", "true")
  input.setAttribute(
    "aria-describedby",
    [hint?.id, el.id].filter(Boolean).join(" ")
  )

  return [label, input, hint, el]
    .filter(Boolean)
    .map((node) => node.outerHTML)
    .join("\n")
}

export default {
  title: "Components/Forms/Form Error",
  tags: ["autodocs"],
  render,
  argTypes: {
    message: { control: "text" },
    withField: {
      name: "With field",
      description: "Show the message under a labelled, invalid text input.",
      control: "boolean",
    },
    withHint: {
      name: "With hint",
      description: "Add a hint between the field and the message.",
      control: "boolean",
      if: { arg: "withField" },
    },
  },
  args: {
    message: "Error message that says how to fix it.",
    withField: false,
    withHint: false,
  },
}

export const Default = {}

export const WithField = {
  args: { withField: true },
}

export const WithFieldAndHint = {
  args: { withField: true, withHint: true },
}
