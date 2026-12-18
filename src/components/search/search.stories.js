// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import search from "./search.html?raw"

const render = ({ placeholder, value, size }) => {
  const template = document.createElement("template")
  template.innerHTML = search.trim()
  const el = template.content.firstElementChild
  const input = el.querySelector(".search__input")

  if (size) el.classList.add(`search--${size}`)
  input.setAttribute("placeholder", placeholder)
  // Set the attribute (not the property) so it shows in "Show code"
  if (value) input.setAttribute("value", value)

  return el.outerHTML
}

export default {
  title: "Components/Forms/Search",
  tags: ["autodocs"],
  render,
  argTypes: {
    placeholder: { control: "text" },
    value: { control: "text" },
    size: { control: "inline-radio", options: ["", "lg"] },
  },
  args: {
    placeholder: "Search projects",
    value: "",
    size: "",
  },
}

export const Default = {}

export const Filled = {
  args: { value: "Spring campaign" },
}

export const Large = {
  args: { size: "lg" },
}
