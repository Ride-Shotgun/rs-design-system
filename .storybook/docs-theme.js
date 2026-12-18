/**
 * Makes the docs pages follow the Light/Dark button. Storybook picks one docs
 * theme when it starts; this wraps its container to choose again every time.
 * The finer points (surfaces, headings, spacing) are in preview.css, where
 * the design system's tokens can be used.
 */
import { DocsContainer } from "@storybook/addon-docs/blocks"
import { create } from "storybook/theming"

const shared = {
  fontBase: '"Inter Tight", sans-serif',
  fontCode: 'ui-monospace, "SF Mono", Consolas, monospace',
}
const light = create({ base: "light", ...shared })
const dark = create({ base: "dark", ...shared })

export const ThemedDocsContainer = (props) =>
  DocsContainer({
    ...props,
    theme: document.documentElement.dataset.theme === "dark" ? dark : light,
  })
