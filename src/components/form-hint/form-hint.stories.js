// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import formHint from "./form-hint.html?raw"
import formLabel from "../form-label/form-label.html?raw"
import textInput from "../text-input/text-input.html?raw"

const toElement = (html) => {
  const template = document.createElement("template")
  template.innerHTML = html.trim()
  return template.content.firstElementChild
}

const render = ({ hint, withField }) => {
  const el = toElement(formHint)
  el.textContent = hint

  if (!withField) return el.outerHTML

  // In context: label, input, then the hint, linked by aria-describedby
  const label = toElement(formLabel)
  const input = toElement(textInput)
  label.setAttribute("for", input.id)
  input.setAttribute("aria-describedby", el.id)

  return [label, input, el].map((node) => node.outerHTML).join("\n")
}

export default {
  title: "Components/Forms/Form Hint",
  tags: ["autodocs"],
  render,
  argTypes: {
    hint: { control: "text" },
    withField: {
      name: "With field",
      description: "Show the hint under a labelled text input.",
      control: "boolean",
    },
  },
  args: {
    hint: "Hint text that helps someone fill in the field.",
    withField: false,
  },
}

export const Default = {}

export const WithField = {
  args: { withField: true },
}
