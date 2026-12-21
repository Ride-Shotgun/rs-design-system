// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import tag from "./tag.html?raw"
import tagCode from "./tag-code.html?raw"

const render = ({ label, code }) => {
  const template = document.createElement("template")
  template.innerHTML = (code ? tagCode : tag).trim()
  const el = template.content.firstElementChild

  el.textContent = label

  return el.outerHTML
}

export default {
  title: "Components/Status and labels/Tag",
  tags: ["autodocs"],
  render,
  argTypes: {
    label: { control: "text" },
    code: {
      description: "Monospace, for codes, IDs and service names.",
      control: "boolean",
    },
  },
  args: {
    label: "Portfolio",
    code: false,
  },
}

export const Default = {}

export const Code = {
  args: { label: "TTR01002", code: true },
}

export const ServiceName = {
  args: { label: "clients-service-79f54b58ff-dt7c6", code: true },
}
