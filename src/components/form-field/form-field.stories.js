// .form-field is the shared base for every text-entry control: it owns the
// border, type and the hover, error, focus and disabled states. It's never
// used alone; each control adds its own class for size and spacing.
//
// This story reuses each control's own HTML file, so it always shows the
// real markup. The control arg picks which one to show the base on.
import select from "../select/select.html?raw"
import textInput from "../text-input/text-input.html?raw"
import textarea from "../textarea/textarea.html?raw"

const CONTROLS = { textInput, textarea, select }

const render = ({ control, error, disabled }) => {
  const template = document.createElement("template")
  template.innerHTML = CONTROLS[control].trim()
  const el = template.content.firstElementChild

  // The select is wrapped in .select, so find the element with the base
  const field = el.matches(".form-field") ? el : el.querySelector(".form-field")

  if (error) {
    field.classList.add("form-field--error")
    field.setAttribute("aria-invalid", "true")
  }

  if (disabled) field.setAttribute("disabled", "")

  return el.outerHTML
}

export default {
  title: "Components/Forms/Form Field",
  tags: ["autodocs"],
  render,
  parameters: {
    docs: {
      description: {
        component:
          'Base class shared by text input, textarea and select. Use it alongside the control\'s own class, for example `class="form-field text-input"`. Mark an invalid field with `.form-field--error` plus `aria-invalid="true"`.',
      },
    },
  },
  argTypes: {
    control: {
      name: "Control",
      description: "Which control the base class is shown on.",
      control: {
        type: "inline-radio",
        labels: {
          textInput: "Text input",
          textarea: "Textarea",
          select: "Select",
        },
      },
      options: ["textInput", "textarea", "select"],
    },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    control: "textInput",
    error: false,
    disabled: false,
  },
}

export const Default = {}
