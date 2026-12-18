/**
 * Checks the colour pairs components rely on against WCAG 2.2 AA, in every
 * colour theme, light and dark. Reads the generated CSS, so run
 * `npm run tokens` first. Exits with 1 when a pair fails.
 *
 *   npm run check:contrast
 *
 * When a component puts a new pair of colours together, add it to PAIRS.
 */
import { readFileSync } from "node:fs"

const TEXT = 4.5
const UI = 3 // icons, borders that identify a control, focus rings

const PAGE = "color-surface-page"
const RAISED = "color-surface-raised"
const SURFACES = [PAGE, RAISED]
const HOVERED = [
  [PAGE, "color-surface-hover-overlay"],
  [RAISED, "color-surface-hover-overlay"],
  [RAISED, "color-surface-hover"],
  [RAISED, "color-surface-selected"],
  [PAGE, "color-surface-selected"],
]
// The window behind the app: each of the backdrop's colours at its strongest,
// and where two overlap
const WINDOW = "color-surface-window"
const BACKDROP = [
  ["color-backdrop-start"],
  ["color-backdrop-middle"],
  ["color-backdrop-end"],
  ["color-backdrop-start", "color-backdrop-end"],
  ["color-backdrop-middle", "color-backdrop-end"],
]
const ON_WINDOW = BACKDROP.map((layers) => [WINDOW, ...layers])
// The same colours, faded, at the top of App Shell's page
const ON_WASH = BACKDROP.map((layers) => [
  PAGE,
  ...layers.map((token) => ({ token, fade: "app-shell-wash-opacity" })),
])

/*
 * Glass: what's behind it, blurred into one colour, made stronger and then
 * tinted. These mirror the mixes in src/tokens/base.css.
 */
const glass = (tint, opacity, backgrounds) =>
  backgrounds.map((layers) => [
    ...[layers].flat(),
    { tint, opacity, saturate: "glass-saturation" },
  ])
// Bars float over the page
const BARS = glass(RAISED, "glass-opacity", [PAGE, RAISED, ...ON_WASH])
// Menus and toasts can open over anything, a filled button included
const ANYTHING = [
  PAGE,
  RAISED,
  ...ON_WINDOW,
  "btn-primary-bg",
  "btn-secondary-bg",
]
const MENUS = glass(RAISED, "glass-opacity-thick", ANYTHING)
const DIALOGS = glass(
  RAISED,
  "glass-opacity-dense",
  ANYTHING.map((layers) => [...[layers].flat(), "color-surface-scrim"])
)
const TOOLTIPS = glass("color-text-strong", "glass-opacity-dense", ANYTHING)
const GLASS = [...BARS, ...MENUS, ...DIALOGS]
const on = (backgrounds, layer) =>
  backgrounds.map((layers) => [...[layers].flat(), layer])

const STATUSES = ["neutral", "discovery", "info", "success", "warning"].concat(
  "muted",
  "danger"
)

// [foreground, backgrounds, minimum]. A background is a token, or a list of
// tokens painted on top of each other, bottom first. glass() makes a layer
// that changes what's under it too.
const PAIRS = [
  ["color-text-default", [...SURFACES, ...HOVERED, ...GLASS, ...ON_WASH], TEXT],
  ["color-text-strong", [...SURFACES, ...HOVERED, ...GLASS, ...ON_WASH], TEXT],
  [
    "color-text-strong",
    on([...BARS, ...MENUS], "color-surface-hover-overlay"),
    TEXT,
  ],
  // On glass, subtle text becomes default text: see glass.css
  ["color-text-subtle", [...SURFACES, ...HOVERED, ...ON_WASH], TEXT],
  ["color-text-link", [...SURFACES, ...HOVERED, ...DIALOGS, ...ON_WASH], TEXT],
  ["color-text-link-accent", [...SURFACES, ...HOVERED], TEXT],
  [
    "color-text-accent",
    SURFACES.map((surface) => [surface, "color-surface-accent-subtle"]),
    TEXT,
  ],
  ["color-text-default", [[PAGE, "color-surface-primary-subtle"]], TEXT],
  ...["", "-hover", "-active"].flatMap((state) => [
    ["btn-primary-text", [`btn-primary-bg${state}`], TEXT],
    ["btn-secondary-text", [`btn-secondary-bg${state}`], TEXT],
  ]),
  [
    "btn-danger-text",
    ["btn-danger-bg", "btn-danger-bg-hover", "btn-danger-bg-active"],
    TEXT,
  ],
  ["btn-primary-stroke-text", SURFACES, TEXT],
  ["btn-secondary-stroke-text", [...SURFACES, ...HOVERED.slice(0, 2)], TEXT],
  // The border is what shows where a field is. Buttons have their label.
  ["form-field-border-color", SURFACES, UI],
  ["form-field-border-color-error", SURFACES, UI],
  ["color-focus", [...SURFACES, ...GLASS], UI],
  ["color-interactive-primary", SURFACES, UI],
  ["color-interactive-off", SURFACES, UI],
  ["color-border-strong", SURFACES, UI],
  // Navigation is on the window itself, and its text darkens on hover
  ["rail-link-color", ON_WINDOW, TEXT],
  ["rail-link-color-active", on(ON_WINDOW, "rail-chip-bg-hover"), TEXT],
  ["rail-chip-icon-active", ["rail-chip-bg-active"], UI],
  ["badge-count-text", ["badge-count-bg"], TEXT],
  // One of a few: on the page, at the top of it, or in a panel
  ...["tabs", "segmented"].flatMap((name) => {
    const track = on([...SURFACES, ...ON_WASH, ...MENUS], `${name}-track-bg`)
    const selected = name === "tabs" ? "tab" : "option"
    return [
      ["color-text-default", track, TEXT],
      ["color-text-strong", on(track, `${name}-${selected}-bg-selected`), TEXT],
    ]
  }),
  ["nav-link-color", ON_WINDOW, TEXT],
  ["nav-link-color-hover", on(ON_WINDOW, "nav-link-bg-hover"), TEXT],
  ["nav-link-color-active", ["nav-link-bg-active"], TEXT],
  ["switch-knob-bg", ["switch-track-bg", "switch-track-bg-on"], UI],
  ["form-error-text", ["form-error-bg"], TEXT],
  ["stat-warning-text", [RAISED], TEXT],
  ["stat-danger-text", [RAISED], TEXT],
  ["color-text-strong", on([...SURFACES, ...DIALOGS], "detail-list-bg"), TEXT],
  ["color-text-default", on(DIALOGS, "detail-list-bg"), TEXT],
  ["color-text-subtle", on(SURFACES, "detail-list-bg"), TEXT],
  [
    "detail-list-warning-text",
    on([...SURFACES, ...DIALOGS], "detail-list-bg"),
    TEXT,
  ],
  ["tooltip-text", TOOLTIPS, TEXT],
  ["menu-danger-text", [...MENUS, "menu-danger-bg-hover"], TEXT],
  // Toast icons
  ...["info", "success", "warning", "danger"].map((status) => [
    `color-status-${status}-text`,
    MENUS,
    UI,
  ]),
  [
    "avatar-text",
    [
      [RAISED, "avatar-bg"],
      [PAGE, "avatar-bg"],
    ],
    TEXT,
  ],
  ["calendar-day-text-selected", ["calendar-day-bg-selected"], TEXT],
  ...STATUSES.map((status) => [
    `color-status-${status}-text`,
    [`color-status-${status}-bg`],
    TEXT,
  ]),
]

// ---------------------------------------------------------------------------
// Reading the CSS
// ---------------------------------------------------------------------------

const DIR = "src/tokens/generated/"

const readBlocks = (file) =>
  [
    ...readFileSync(DIR + file, "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .matchAll(/([^{}]+)\{([^}]*)\}/g),
  ].map(([, selector, body]) => ({
    selector: selector.trim(),
    vars: Object.fromEntries(
      [...body.matchAll(/--rs-([\w-]+):\s*([^;]+);/g)].map(
        ([, name, value]) => [name, value.replace(/\s+/g, " ").trim()]
      )
    ),
  }))

const [light] = readBlocks("tokens.light.css")
const [dark] = readBlocks("tokens.dark.css")
// The brand blocks repeat the brand colours for use inside another theme
const [mapLight, mapDark, ...palettes] = readBlocks("tokens.themes.css").filter(
  ({ selector }) => !selector.includes('"brand"')
)

/** Every token's value for one theme and mode, in the cascade's order. */
const tokensFor = (palette, isDark) => ({
  ...light.vars,
  ...(isDark && dark.vars),
  ...(palette && mapLight.vars),
  ...(palette && isDark && mapDark.vars),
  ...palette?.vars,
})

// ---------------------------------------------------------------------------
// Colour
// ---------------------------------------------------------------------------

const resolve = (name, tokens) => {
  const value = tokens[name]
  if (value === undefined) throw new Error(`--rs-${name} isn't defined`)
  const reference = value.match(/^var\(\s*--rs-([\w-]+)\s*\)$/)
  return reference ? resolve(reference[1], tokens) : value
}

/** "hsl(229 33% 97% / 10%)" -> [r, g, b, alpha], each 0 to 1. */
const parse = (value) => {
  if (value === "transparent") return [0, 0, 0, 0]
  const match = value.match(
    /^hsl\(([\d.]+) ([\d.]+)% ([\d.]+)%(?: \/ ([\d.]+)%)?\)$/
  )
  if (!match) throw new Error(`Can't read the colour "${value}"`)
  const [h, s, l, a = 100] = match.slice(1).map((part) => part && Number(part))
  const channel = (n) => {
    const k = (n + h / 30) % 12
    const chroma = (s / 100) * Math.min(l / 100, 1 - l / 100)
    return l / 100 - chroma * Math.max(-1, Math.min(k - 3, 9 - k, 1))
  }
  return [channel(0), channel(8), channel(4), a / 100]
}

const paint = (top, bottom) => [
  ...[0, 1, 2].map((i) => top[i] * top[3] + bottom[i] * (1 - top[3])),
  1,
]

/** The saturate() filter, for what shows through glass. */
const saturate = (colour, amount) => {
  const grey = 0.213 * colour[0] + 0.715 * colour[1] + 0.072 * colour[2]
  return colour.map((channel, i) =>
    i === 3
      ? channel
      : Math.min(1, Math.max(0, grey + (channel - grey) * amount))
  )
}

const luminance = ([r, g, b]) => {
  const [lr, lg, lb] = [r, g, b].map((v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  )
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
}

const contrast = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

// ---------------------------------------------------------------------------

let checked = 0
const failures = []

for (const palette of [null, ...palettes]) {
  for (const isDark of [false, true]) {
    const tokens = tokensFor(palette, isDark)
    const name = palette?.selector.match(/data-palette="([^"]+)"/)[1] ?? "brand"
    const colour = (token) => parse(resolve(token, tokens))
    const addLayer = (below, layer) => {
      if (typeof layer === "string") return paint(colour(layer), below)
      if (layer.fade) {
        const [r, g, b, alpha] = colour(layer.token)
        return paint([r, g, b, alpha * resolve(layer.fade, tokens)], below)
      }
      const strength = layer.saturate ? Number(tokens[layer.saturate]) : 1
      const tint = [
        ...colour(layer.tint).slice(0, 3),
        Number(resolve(layer.opacity, tokens)),
      ]
      return paint(tint, saturate(below, strength))
    }

    for (const [foreground, backgrounds, minimum] of PAIRS) {
      for (const background of backgrounds) {
        const layers = [background].flat()
        const behind = layers.slice(1).reduce(addLayer, colour(layers[0]))
        const ratio = contrast(paint(colour(foreground), behind), behind)
        checked += 1
        if (ratio < minimum) {
          failures.push(
            `${name} ${isDark ? "dark" : "light"}: ${foreground} on ${layers.map((layer) => (layer.tint ? `glass (${layer.opacity})` : (layer.token ?? layer))).join(" + ")} is ${ratio.toFixed(2)}, needs ${minimum}`
          )
        }
      }
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"))
  console.error(`\n${failures.length} of ${checked} colour pairs fail.`)
  process.exit(1)
}
console.log(
  `✔︎ ${checked} colour pairs pass in ${palettes.length + 1} themes, light and dark.`
)
