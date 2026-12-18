// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import dataTable from "./data-table.html?raw"
import { initDataTable } from "./data-table.js"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ selected }) => {
  const el = toElement(dataTable)
  const boxes = el.querySelectorAll("tbody .checkbox__input")
  ;[...boxes]
    .slice(0, selected)
    .forEach((box) => box.setAttribute("checked", ""))
  initDataTable(el)
  return el
}

export default {
  title: "Components/Data Display/Data Table",
  tags: ["autodocs"],
  render,
  argTypes: {
    selected: {
      name: "selected rows",
      control: { type: "range", min: 0, max: 4 },
    },
  },
  args: { selected: 0 },
}

export const Default = {}

export const WithSelection = { args: { selected: 2 } }
