// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import link from "./link.html?raw"

const render = ({ label, inSentence }) => {
  const template = document.createElement("template")
  template.innerHTML = link.trim()
  const el = template.content.firstElementChild
  el.textContent = label

  return inSentence
    ? `<p>Only project members can see this. ${el.outerHTML} to ask for access.</p>`
    : el.outerHTML
}

export default {
  title: "Components/Actions/Link",
  tags: ["autodocs"],
  render,
  argTypes: {
    label: { control: "text" },
    inSentence: {
      name: "In a sentence",
      description: "Show the link where it's meant to be used.",
      control: "boolean",
    },
  },
  args: {
    label: "Contact the project owner",
    inSentence: true,
  },
}

export const Default = {}

export const OnItsOwn = {
  args: { inSentence: false },
}
