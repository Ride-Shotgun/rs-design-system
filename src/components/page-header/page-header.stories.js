// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import pageHeader from "./page-header.html?raw"
import breadcrumbs from "../breadcrumbs/breadcrumbs.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ title, description, actions, parents }) => {
  const el = toElement(pageHeader)
  el.querySelector(".page-header__title").textContent = title
  const text = el.querySelector(".page-header__description")
  if (description) text.textContent = description
  else text.remove()
  if (!actions) el.querySelector(".page-header__actions").remove()

  if (parents) {
    const nav = toElement(breadcrumbs)
    nav.classList.add("page-header__breadcrumbs")
    el.prepend(nav)
  }
  return el.outerHTML
}

export default {
  title: "Components/Layout/Page Header",
  tags: ["autodocs"],
  render,
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    actions: { control: "boolean" },
    parents: { name: "breadcrumbs", control: "boolean" },
  },
  args: {
    title: "Projects",
    description: "Everything in production this quarter.",
    actions: true,
    parents: false,
  },
}

export const Default = {}

export const WithBreadcrumbs = {
  args: { title: "Spring campaign", parents: true },
}

export const TitleOnly = { args: { description: "", actions: false } }
