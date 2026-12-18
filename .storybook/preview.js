import { withThemeByDataAttribute } from "@storybook/addon-themes"
import { addons } from "storybook/preview-api"
import {
  GLOBALS_UPDATED,
  NAVIGATE_URL,
  SET_GLOBALS,
} from "storybook/internal/core-events"

import palettes from "../tokens/themes.json"
import ComponentPage from "./component-page.mdx"
import { ThemedDocsContainer } from "./docs-theme.js"
import "../src/index.css"
import "./preview.css"

const THEMES = { light: "light", dark: "dark" }
const DEFAULT_THEME = "light"
const DEFAULT_PALETTE = "brand"

/*
 * withThemeByDataAttribute only runs when a story renders, so MDX pages
 * with no stories (the Foundations docs) would never get data-theme.
 * Mirror the `theme` global onto <html> directly as well. The colour theme
 * (`palette`) is only set here.
 */
const applyTheme = (globals = {}) => {
  document.documentElement.setAttribute(
    "data-theme",
    THEMES[globals.theme] ?? THEMES[DEFAULT_THEME]
  )
  document.documentElement.setAttribute(
    "data-palette",
    globals.palette ?? DEFAULT_PALETTE
  )
  document.documentElement.toggleAttribute("data-glass", false)
  if (globals.glass === "off") document.documentElement.dataset.glass = "off"
}

/*
 * parameters.backdrop: true puts a story on the window, with the theme's
 * colours behind it, for what sits there or shows it through. It fills the
 * canvas, or the story's own box on a docs page.
 */
const withBackdrop = (story, { parameters, viewMode }) => {
  const inCanvas = viewMode === "story"
  document.body.classList.toggle(
    "backdrop",
    Boolean(parameters.backdrop && inCanvas)
  )
  if (!parameters.backdrop || inCanvas) return story()

  const wrapper = document.createElement("div")
  wrapper.className = "backdrop sb-backdrop"
  const content = story()
  if (typeof content === "string") wrapper.innerHTML = content
  else wrapper.append(content)
  return wrapper
}

applyTheme()
const channel = addons.getChannel()

/*
 * Stories in a frame on a docs page send their events to that page too. Only
 * listen to its own: an event has its sender's id, and is `this` in a listener.
 */
const onGlobals = (name, listener) =>
  channel.on(name, function ({ globals }) {
    if (this.from === channel.sender) listener(globals)
  })

onGlobals(SET_GLOBALS, applyTheme)
onGlobals(GLOBALS_UPDATED, (globals) => {
  applyTheme(globals)
  // Frames take the choices from this page when they load: see
  // preview-head.html
  document
    .querySelectorAll("#storybook-docs iframe")
    .forEach((frame) => frame.contentWindow.location.reload())
})

/*
 * Links from one docs page to another: <a href="?path=/docs/…">. Storybook
 * only handles those in Markdown; this does the ones inside tables.
 */
document.addEventListener("click", (event) => {
  const link = event.target.closest?.('a[href^="?path="]')
  const { defaultPrevented, ctrlKey, metaKey, shiftKey } = event
  if (!link || defaultPrevented || ctrlKey || metaKey || shiftKey) return
  event.preventDefault()
  channel.emit(NAVIGATE_URL, link.getAttribute("href"))
})

/** @type { import('@storybook/html-vite').Preview } */
const preview = {
  initialGlobals: {
    theme: DEFAULT_THEME,
    palette: DEFAULT_PALETTE,
    glass: "on",
  },
  globalTypes: {
    glass: {
      description:
        "Glass, or the solid surfaces people get who ask for less transparency",
      toolbar: {
        title: "Glass",
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "on", title: "Glass" },
          { value: "off", title: "Solid" },
        ],
      },
    },
    palette: {
      description: "Colour theme",
      toolbar: {
        title: "Colour theme",
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: DEFAULT_PALETTE, title: "Ride Shotgun" },
          ...Object.entries(palettes).map(([value, { $description }]) => ({
            value,
            title: $description,
          })),
        ],
      },
    },
  },
  decorators: [
    withBackdrop,
    (story, { globals }) => {
      applyTheme(globals)
      return story()
    },
    withThemeByDataAttribute({
      themes: THEMES,
      defaultTheme: DEFAULT_THEME,
      attributeName: "data-theme",
      parentSelector: "html",
    }),
  ],
  parameters: {
    docs: {
      container: ThemedDocsContainer,
      page: ComponentPage,
      // Show code without the wrappers that only arrange a story
      source: { excludeDecorators: true },
    },
    // The canvas background comes from --rs-color-surface-page (preview.css)
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          "Foundations",
          [
            "Overview",
            "Getting started",
            "Principles",
            "Accessibility",
            "Layout and spacing",
            "Size and shape",
            "Colour",
            ["Using colour", "Themes", "Primitives"],
            "Typography",
            "Icons",
            "Depth and glass",
            "Motion",
            "Writing",
            "Design tokens",
            "Spacing, radius and border width",
            "Z-index",
            "Component tokens",
          ],
          // What to use when
          "Guidelines",
          [
            "Navigation",
            "Actions",
            "Choosing a control",
            "Forms",
            "Dialogs and panels",
            "Feedback",
            "Data",
          ],
          // Each tier composes the ones above it:
          // components use tokens, patterns arrange components,
          // layouts give patterns and components a place on the page
          "Components",
          [
            "Actions",
            "Forms",
            "Layout",
            "Data Display",
            "Feedback",
            "Navigation",
          ],
          "Patterns",
          "Layouts",
          "*",
        ],
      },
    },
  },
}

export default preview
