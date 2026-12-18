// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
//
// Uses the Dialog's styles, so it has no CSS of its own.
import confirmation from "./confirmation.html?raw"
import { confirmAction } from "./confirmation.js"
import { toElement } from "../../../.storybook/to-element.js"

export default {
  title: "Components/Feedback/Confirmation",
  tags: ["autodocs"],
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "20rem" } },
  },
}

// Opened from JavaScript, which is how an app would use it
export const FromJavaScript = {
  render: () => {
    const el = toElement(`<div class="stack stack--row">
      <button class="btn btn--lg btn--danger" type="button">Delete project</button>
      <output></output>
    </div>`)
    el.querySelector("button").addEventListener("click", async () => {
      const confirmed = await confirmAction({
        title: "Delete “Spring campaign”?",
        description:
          "Its 20 shots and all comments will be deleted. This can't be undone.",
        confirmLabel: "Delete project",
        danger: true,
      })
      el.querySelector("output").textContent = confirmed
        ? "Deleted"
        : "Cancelled"
    })
    return el
  },
}

export const Open = {
  render: () => confirmation.trim(),
  play: ({ canvasElement }) =>
    canvasElement.querySelector("dialog").showModal(),
}
