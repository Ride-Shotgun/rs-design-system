// A pattern is plain HTML that composes existing components. The markup
// uses the component classes unchanged; the pattern only adds its own
// block (.radio-group) for layout.
import radioGroup from "./radio-group.html?raw"

const render = ({ direction, legend }) => {
  const template = document.createElement("template")
  template.innerHTML = radioGroup.trim()
  const el = template.content.firstElementChild

  el.classList.replace("radio-group--vertical", `radio-group--${direction}`)
  el.querySelector("legend").textContent = legend

  return el.outerHTML
}

export default {
  title: "Patterns/Radio Group",
  tags: ["autodocs"],
  render,
  argTypes: {
    direction: {
      control: {
        type: "inline-radio",
        labels: { vertical: "Vertical", horizontal: "Horizontal" },
      },
      options: ["vertical", "horizontal"],
    },
    legend: { control: "text" },
  },
  args: {
    direction: "vertical",
    legend: "Group label",
  },
}

export const Vertical = {}

export const Horizontal = {
  args: { direction: "horizontal" },
}
