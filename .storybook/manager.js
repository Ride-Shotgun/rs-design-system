// Storybook's own frame around the previews, kept plain so they stand out
import { addons } from "storybook/manager-api"
import { create } from "storybook/theming"

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Ride Shotgun design system",
    fontBase:
      'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
    appBg: "#f2f2f5",
    appBorderColor: "#e0e0e5",
    appBorderRadius: 10,
    barSelectedColor: "#374373",
    colorSecondary: "#374373",
  }),
})
