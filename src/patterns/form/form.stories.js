// A pattern is plain HTML that composes existing components. The markup
// uses the component classes unchanged; the pattern only adds its own
// block (.form) to stack the fields.
//
// The HTML file shows the form with its validation errors. Without
// errors, the render function removes each .form-error and takes the
// error state off the control it describes.
import form from "./form.html?raw"

const render = ({ errors }) => {
  const template = document.createElement("template")
  template.innerHTML = form.trim()
  const el = template.content.firstElementChild

  if (!errors) {
    el.querySelectorAll(".form-error").forEach((error) => {
      const field = el.querySelector(`[aria-describedby~="${error.id}"]`)
      const describedBy = field
        .getAttribute("aria-describedby")
        .split(" ")
        .filter((id) => id !== error.id)
        .join(" ")

      if (describedBy) field.setAttribute("aria-describedby", describedBy)
      else field.removeAttribute("aria-describedby")
      field.classList.remove("form-field--error")
      field.removeAttribute("aria-invalid")
      error.remove()
    })
  }

  return el.outerHTML
}

export default {
  title: "Patterns/Form",
  tags: ["autodocs"],
  render,
  argTypes: {
    errors: {
      name: "Errors",
      description: "Show validation errors on the required fields.",
      control: "boolean",
    },
  },
  args: {
    errors: false,
  },
}

export const Example = {}

export const WithErrors = {
  args: { errors: true },
}
