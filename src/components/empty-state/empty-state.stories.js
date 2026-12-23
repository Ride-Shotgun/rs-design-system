// Each example is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
//
//   empty-state.html       nothing here yet, with an action to add some
//   empty-state-info.html  nothing to do, so no action
import card from "../card/card.html?raw"
import emptyState from "./empty-state.html?raw"
import emptyStateInfo from "./empty-state-info.html?raw"

const toElement = (html) => {
  const template = document.createElement("template")
  template.innerHTML = html.trim()
  return template.content.firstElementChild
}

const render = (html, { title, text }) => {
  const el = toElement(html)

  el.querySelector(".empty-state__title").textContent = title

  const textEl = el.querySelector(".empty-state__text")
  if (text) textEl.textContent = text
  else textEl.remove()

  return el
}

export default {
  title: "Components/Feedback/Empty State",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Shown in place of data that isn't there yet, so the space is never blank. It says what would be here and, when the user can change that, offers the action that does. It fills its container and centres its content, so it works on a page, in a card, in place of a table or in a modal body.",
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    text: {
      control: "text",
      description: "`.empty-state__text`. Leave empty to remove.",
    },
  },
}

// Nothing here yet, with the action that adds the first item
export const Default = {
  render: (args) => render(emptyState, args).outerHTML,
  args: {
    title: "No proofs are under way",
    text: "Pick the assets, choose who reviews them and in what order.",
  },
}

// Nothing for the user to do, so there's no action
export const NoAction = {
  render: (args) => render(emptyStateInfo, args).outerHTML,
  args: {
    title: "All caught up",
    text: "Every open request has an answer from the team.",
  },
}

// In place of a card's content: the empty state replaces what the card
// would list, and the card keeps its title
export const InCard = {
  render: (args) => {
    const el = toElement(card)
    el.querySelector(".card__title").textContent = "Open requests"
    el.querySelector(".card__text").replaceWith(render(emptyStateInfo, args))
    el.querySelector(".card__meta").remove()
    return `<div style="max-width: 24rem">${el.outerHTML}</div>`
  },
  args: {
    title: "All caught up",
    text: "Every open request has an answer from the team.",
  },
}
