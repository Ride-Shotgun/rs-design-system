// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import pagination from "./pagination.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ firstPage }) => {
  const el = toElement(pagination)

  if (firstPage) {
    const [previous, one, two] = el.querySelectorAll(".pagination__link")
    previous.removeAttribute("href")
    // Without a href it's no longer a link to screen readers, so say so
    previous.setAttribute("role", "link")
    previous.setAttribute("aria-disabled", "true")
    two.removeAttribute("aria-current")
    one.setAttribute("aria-current", "page")
  }
  return el.outerHTML
}

export default {
  title: "Components/Data Display/Pagination",
  tags: ["autodocs"],
  render,
  argTypes: { firstPage: { name: "on the first page", control: "boolean" } },
  args: { firstPage: false },
}

export const Default = {}

export const FirstPage = { args: { firstPage: true } }
