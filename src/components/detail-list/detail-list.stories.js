// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import detailList from "./detail-list.html?raw"

export default {
  title: "Components/Data Display/Detail List",
  tags: ["autodocs"],
  render: () => detailList.trim(),
  // On a card, at the width of a drawer
  decorators: [
    (story) => `<div class="card" style="max-width: 24rem">${story()}</div>`,
  ],
}

export const Default = {}
