// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import skeleton from "./skeleton.html?raw"

export default {
  title: "Components/Data Display/Skeleton",
  tags: ["autodocs"],
  render: () => skeleton.trim(),
  decorators: [(story) => `<div style="max-width: 26rem">${story()}</div>`],
}

export const Text = {}

export const Person = {
  render:
    () => `<div class="stack stack--row" style="flex-wrap: nowrap" aria-busy="true">
  <span class="visually-hidden">Loading…</span>
  <span class="skeleton skeleton--circle" aria-hidden="true"></span>
  <span class="stack stack--sm" style="flex: 1" aria-hidden="true">
    <span class="skeleton skeleton--text"></span>
    <span class="skeleton skeleton--text"></span>
  </span>
</div>`,
}

export const Block = {
  render: () => `<div aria-busy="true">
  <span class="visually-hidden">Loading…</span>
  <span class="skeleton" aria-hidden="true"></span>
</div>`,
}
