// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
//
//   tabs.html       links that switch between views (aria-current)
//   tabs-icon.html  toggle buttons with icons, a theme switch (aria-pressed)
import tabs from "./tabs.html?raw"
import tabsIcon from "./tabs-icon.html?raw"

// Story style -> HTML file and modifier class
const STYLES = {
  pill: { html: tabs, modifier: "tabs--pill" },
  "pill-icon": { html: tabsIcon, modifier: "tabs--pill" },
  text: { html: tabs, modifier: "tabs--text" },
}

// Example counts, as in the people filter in Dash
const COUNTS = ["14", "3", "11", "6"]

const render = ({ style, counts }) => {
  const { html, modifier } = STYLES[style]
  const template = document.createElement("template")
  template.innerHTML = html.trim()
  const el = template.content.firstElementChild

  el.classList.replace("tabs--pill", modifier)

  if (counts) {
    el.querySelectorAll(".tabs__tab").forEach((tab, i) => {
      tab.insertAdjacentHTML(
        "beforeend",
        ` <span class="tabs__count">${COUNTS[i]}</span>`
      )
    })
  }

  return el.outerHTML
}

export default {
  title: "Components/Navigation/Tabs",
  tags: ["autodocs"],
  render,
  parameters: {
    docs: {
      description: {
        component:
          'A row of options with one selected. The selected tab uses the primary button\'s tokens, so the two stay in step. Set the selected tab with `aria-current="page"` on links, `aria-pressed="true"` on toggle buttons, or `aria-selected="true"` on `role="tab"` buttons, which also need arrow-key handling in JS.',
      },
    },
  },
  argTypes: {
    style: {
      control: {
        type: "inline-radio",
        labels: {
          pill: "Pill",
          "pill-icon": "Pill with icon",
          text: "Text",
        },
      },
      options: Object.keys(STYLES),
    },
    counts: {
      control: "boolean",
      description: "Add a `.tabs__count` after each label.",
    },
  },
  args: {
    style: "pill",
    counts: false,
  },
}

export const Default = {}
