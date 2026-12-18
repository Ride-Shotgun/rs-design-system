// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import toast from "./toast.html?raw"
import { showToast } from "./toast.js"
import { toElement } from "../../../.storybook/to-element.js"

export default {
  title: "Components/Feedback/Toast",
  tags: ["autodocs"],
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "16rem" } },
  },
}

const EXAMPLES = {
  Saved: { title: "Project saved" },
  "With undo": {
    title: "Project archived",
    variant: "info",
    action: { label: "Undo" },
  },
  Error: {
    title: "The upload failed",
    description: "Check your connection and try again.",
    variant: "danger",
  },
}

export const FromJavaScript = {
  render: () => {
    const el = toElement(`<div class="stack stack--row stack--sm"></div>`)
    Object.entries(EXAMPLES).forEach(([label, options]) => {
      const button = toElement(
        `<button class="btn btn--lg btn--secondary-stroke" type="button"></button>`
      )
      button.textContent = label
      button.addEventListener("click", () => showToast(options))
      el.append(button)
    })
    return el
  },
}

// The markup on its own, for design review
export const Markup = {
  render: () => `<ol style="max-width: 24rem">${toast}</ol>`,
}
