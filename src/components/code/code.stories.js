// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import code from "./code.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ value }) => {
  const el = toElement(code)
  el.textContent = value
  return el.outerHTML
}

export default {
  title: "Components/Data Display/Code",
  tags: ["autodocs"],
  render,
  argTypes: { value: { control: "text" } },
  args: { value: "JOHN_LEWIS" },
}

export const Default = {}

export const InASentence = {
  render: (args) =>
    `<p>The folder is called ${render(args)} on every server.</p>`,
}
