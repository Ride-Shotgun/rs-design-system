// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import datePicker from "./date-picker.html?raw"
import { initDatePicker } from "./date-picker.js"

const render = ({ label, value, min, max }) => {
  const el = document.createElement("div")
  el.style.maxWidth = "16rem"
  el.innerHTML = `<label class="form-label" for="date"></label>${datePicker}`
  el.querySelector("label").textContent = label

  const input = el.querySelector("input")
  Object.entries({ value, min, max }).forEach(([name, date]) => {
    if (date) input.setAttribute(name, date)
    else input.removeAttribute(name)
  })
  initDatePicker(el.querySelector(".date-picker"))
  return el
}

export default {
  title: "Components/Forms/Date Picker",
  tags: ["autodocs"],
  render,
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "28rem" } },
  },
  argTypes: {
    label: { control: "text" },
    value: { description: "YYYY-MM-DD", control: "text" },
    min: { description: "YYYY-MM-DD", control: "text" },
    max: { description: "YYYY-MM-DD", control: "text" },
  },
  args: { label: "Delivery date", value: "2027-03-12", min: "", max: "" },
}

export const Default = {}

// Opens it for design review; in the docs it starts closed
const open = ({ canvasElement }) =>
  canvasElement.querySelector("[popovertarget]").click()

export const Open = { play: open }

export const WithLimits = {
  args: { min: "2027-03-08", max: "2027-03-26" },
  play: open,
}
