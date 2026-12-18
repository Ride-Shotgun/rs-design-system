// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import commandMenu from "./command-menu.html?raw"
import { initCommandMenu } from "./command-menu.js"

const render = () => {
  const el = document.createElement("div")
  el.innerHTML = `<div class="stack stack--row">
    <button
      class="btn btn--lg btn--secondary-stroke"
      type="button"
      command="show-modal"
      commandfor="command-menu"
    >
      Search
    </button>
    <output>Or press Ctrl+K</output>
  </div>
  ${commandMenu}`
  initCommandMenu(el.querySelector("dialog"))
  el.addEventListener("command-menu:select", ({ detail }) => {
    el.querySelector("output").textContent = `Chose ${detail.label}`
  })
  return el
}

export default {
  title: "Components/Navigation/Command Menu",
  tags: ["autodocs"],
  render,
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "30rem" } },
  },
}

export const Default = {}

// Opens it for design review; in the docs it starts closed
export const Open = {
  play: ({ canvasElement }) =>
    canvasElement.querySelector("[commandfor]").click(),
}
