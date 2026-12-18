/**
 * Generates the reference parts of the Foundations pages from the DTCG JSON
 * in /tokens. The words around them are in the .mdx files.
 *
 * The JSON is the source of truth: add a token there and it appears here, with
 * its $description as the note on what it's for. Swatches and samples are
 * styled with var(--rs-…), never raw JSON values, so they follow the active
 * theme. Run `npm run tokens` after editing the JSON so the CSS variables
 * exist.
 */
import primitives from "../../tokens/primitives.json"
import semanticLight from "../../tokens/semantic.light.json"
import semanticDark from "../../tokens/semantic.dark.json"
import componentLight from "../../tokens/component.light.json"
import componentDark from "../../tokens/component.dark.json"
import themes from "../../tokens/themes.json"

import "./token-docs.css"

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Flatten a DTCG tree into [{ path, type, value, description }]. */
const flatten = (node, path = [], inheritedType) => {
  const type = node.$type ?? inheritedType

  if ("$value" in node) {
    return [{ path, type, value: node.$value, description: node.$description }]
  }

  return Object.entries(node)
    .filter(([name]) => !name.startsWith("$"))
    .flatMap(([name, child]) => flatten(child, [...path, name], type))
}

const toKey = (path) => path.join(".")
const toVar = (path) => `--rs-${path.join("-")}`

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

/**
 * "{color.grey.700}" -> "color.grey.700"; arrays are comma-joined, and a
 * shadow layer is written in CSS order.
 */
const formatValue = (value) => {
  if (Array.isArray(value)) return value.map(formatValue).join(", ")
  if (typeof value === "object") {
    const { offsetX, offsetY, blur, spread, color } = value
    return [offsetX, offsetY, blur, spread, color].map(formatValue).join(" ")
  }
  const reference = String(value).match(/^\{(.+)\}$/)
  return reference ? reference[1] : String(value)
}

/** "0.875rem" -> "0.875rem · 14px" */
const withPixels = (value) => {
  const rem = String(value).match(/^([\d.]+)rem$/)
  return rem ? `${value} · ${Number(rem[1]) * 16}px` : formatValue(value)
}

/** "font-size" -> "Font size", "2xl" stays as is. */
const humanise = (name) => {
  const words = name.replace(/-/g, " ")
  return words.charAt(0).toUpperCase() + words.slice(1)
}

/** Group while keeping the order the tokens appear in the JSON. */
const groupBy = (tokens, getGroup) => {
  const groups = new Map()
  for (const token of tokens) {
    const group = getGroup(token)
    if (!groups.has(group)) groups.set(group, [])
    groups.get(group).push(token)
  }
  return groups
}

/**
 * Merge a light and dark file into rows of { path, type, light, dark }.
 * Light order comes first; dark-only tokens are appended.
 */
const pairThemes = (lightTokens, darkTokens) => {
  const rows = new Map()
  for (const token of lightTokens) {
    rows.set(toKey(token.path), { ...token, light: token.value })
  }
  for (const token of darkTokens) {
    const key = toKey(token.path)
    rows.set(key, { ...token, ...rows.get(key), dark: token.value })
  }
  return [...rows.values()]
}

// Everything that isn't a component's own, with its light and dark value
const rows = pairThemes(
  [...flatten(primitives), ...flatten(semanticLight)],
  flatten(semanticDark)
)

/** Tokens whose path starts with this group, such as "space". */
const tokensIn = (group) => rows.filter(({ path }) => path[0] === group)

// ---------------------------------------------------------------------------
// Markup
// ---------------------------------------------------------------------------

const code = (text) => `<code class="rs-docs__code">${escapeHtml(text)}</code>`
const muted = (text) =>
  `<span class="rs-docs__muted">${escapeHtml(text)}</span>`
const valueCell = (value) =>
  muted(value === undefined ? "Same" : formatValue(value))

/** The variable's name, with what it's for underneath. */
const nameCell = ({ path, description }) =>
  code(toVar(path)) + (description ? muted(description) : "")

const page = (body) => `<div class="rs-docs">${body}</div>`

const section = (title, body) => `
  <section class="rs-docs__section">
    <h3 class="rs-docs__heading">${escapeHtml(title)}</h3>
    ${body}
  </section>`

const table = (headings, cells) => `
  <div class="rs-docs__panel">
    <table class="rs-docs__table">
      <thead>
        <tr>${headings
          .map(
            (heading) => `<th class="rs-docs__th" scope="col">${heading}</th>`
          )
          .join("")}</tr>
      </thead>
      <tbody>
        ${cells
          .map(
            (row) =>
              `<tr>${row.map((cell) => `<td class="rs-docs__td">${cell}</td>`).join("")}</tr>`
          )
          .join("")}
      </tbody>
    </table>
  </div>`

const chip = (path) =>
  `<span class="rs-docs__chip" style="background-color: var(${toVar(path)})"></span>`

const tiles = (items) =>
  page(`
    <ul class="rs-docs__tiles">
      ${items.map((item) => `<li class="rs-docs__tile">${item}</li>`).join("")}
    </ul>`)

// ---------------------------------------------------------------------------
// Colour
// ---------------------------------------------------------------------------

/** Colour primitives: one ramp per hue, see-through steps after the solid. */
export const renderPalette = () => {
  const colours = flatten(primitives).filter((token) => token.type === "color")
  const groups = groupBy(colours, ({ path }) =>
    path.length > 2 ? path[1] : path.at(-1).replace(/-a\d+$/, "")
  )
  const isSolid = ({ path }) => !/-a\d+$/.test(path.at(-1))

  const ramp = (tokens) => `
    <ul class="rs-docs__ramp">
      ${tokens
        .map(
          (token) => `
            <li class="rs-docs__step">
              <span class="rs-docs__step-fill" style="background-color: var(${toVar(token.path)})"></span>
              ${code(token.path.slice(1).join("-"))}
              ${muted(formatValue(token.value).replace(/^hsl\((.+)\)$/, "$1"))}
            </li>`
        )
        .join("")}
    </ul>`

  return page(
    [...groups]
      .map(([hue, tokens]) => {
        const clear = tokens.filter((token) => !isSolid(token))
        return section(
          humanise(hue),
          ramp(tokens.filter(isSolid)) + (clear.length ? ramp(clear) : "")
        )
      })
      .join("")
  )
}

/** Shows a colour doing its job, rather than as a square of paint. */
const ROLE_PREVIEWS = {
  text: ({ path }) => {
    // Text made to go on a filled button is shown on one
    const fill = path[2].match(/^on-(.+)/)?.[1]
    const background = fill
      ? `var(--rs-color-interactive-${fill})`
      : path[2] === "inverse"
        ? "var(--rs-color-text-strong)"
        : "transparent"
    return `<span class="rs-docs__letters" style="color: var(${toVar(path)}); background-color: ${background}">Aa</span>`
  },
  border: ({ path }) =>
    `<span class="rs-docs__chip" style="border: var(--rs-border-width-md) solid var(${toVar(path)})"></span>`,
  focus: ({ path }) =>
    `<span class="rs-docs__chip" style="outline: var(--rs-border-width-md) solid var(${toVar(path)}); outline-offset: var(--rs-border-width-md)"></span>`,
}

/** One group of semantic colours, such as "surface", light and dark. */
export const renderColourRoles = (group) => {
  const preview = ROLE_PREVIEWS[group] ?? (({ path }) => chip(path))
  const tokens = flatten(semanticLight)
    .filter(({ path }) => path[0] === "color" && path[1] === group)
    .map(({ path }) => rows.find((row) => toKey(row.path) === toKey(path)))

  return page(
    table(
      ["Sample", "Token", "Light", "Dark"],
      tokens.map((token) => [
        preview(token),
        nameCell(token),
        valueCell(token.light),
        valueCell(token.dark),
      ])
    )
  )
}

/** The surfaces, one inside the other, the way a page is built. */
export const renderSurfaces = () =>
  page(`
    <div class="rs-docs__surface rs-docs__surface--window">
      <span class="rs-docs__surface-name">Window</span>
      <div class="rs-docs__surface rs-docs__surface--page">
        <span class="rs-docs__surface-name">Page</span>
        <div class="rs-docs__surface rs-docs__surface--raised">
          <span class="rs-docs__surface-name">Raised</span>
          <p>Cards, tables and fields</p>
        </div>
        <div class="rs-docs__surface rs-docs__surface--raised">
          <p class="rs-docs__surface-row rs-docs__surface-row--hover">Hover</p>
          <p class="rs-docs__surface-row rs-docs__surface-row--selected">Selected</p>
        </div>
      </div>
    </div>`)

/** The status colours as the badges they're made for. */
export const renderStatuses = () => {
  const statuses = new Set(
    Object.keys(semanticLight.color.status).map((name) =>
      name.replace(/-(bg|text)$/, "")
    )
  )
  return page(
    `<div class="rs-docs__row">${[...statuses]
      .map(
        (status) =>
          `<span class="badge badge--${status}">${humanise(status)}</span>`
      )
      .join("")}</div>`
  )
}

/**
 * One small window per colour theme, light and dark. These show raw JSON
 * values, the one exception on these pages: a theme's variables only exist
 * while that theme is on.
 */
export const renderColourThemes = () => {
  const stepsOf = (name) => (step) => {
    const value = themes[name][step].$value
    const reference = formatValue(value)
    if (reference === value) return value
    return reference.startsWith("color.theme.")
      ? stepsOf(name)(reference.replace("color.theme.", ""))
      : `var(${toVar(reference.split("."))})`
  }

  // The same few shapes as App Shell: a window, a page, a card, two buttons
  const preview = (step, isDark) => {
    const [window, accent, pageColour, card, shade] = isDark
      ? ["950", "400", "grey-850", "grey-750", "dark-"]
      : ["window", "500", "blue-50", "white", ""]
    return `
      <div class="rs-docs__mini" style="
        --mini-window: ${step(window)};
        --mini-start: ${step(`backdrop-${shade}start`)};
        --mini-middle: ${step(`backdrop-${shade}middle`)};
        --mini-end: ${step(`backdrop-${shade}end`)};
        --mini-page: var(--rs-color-${pageColour});
        --mini-card: var(--rs-color-${card});
        --mini-accent: ${step(accent)};
        --mini-control: ${step("control")};
      ">
        <span class="rs-docs__mini-rail"></span>
        <span class="rs-docs__mini-page">
          <span class="rs-docs__mini-card"></span>
          <span class="rs-docs__mini-button rs-docs__mini-button--accent"></span>
          <span class="rs-docs__mini-button"></span>
        </span>
      </div>`
  }

  return page(`
    <ul class="rs-docs__themes">
      ${Object.entries(themes)
        .map(
          ([name, theme]) => `
            <li class="rs-docs__theme">
              <div class="rs-docs__theme-pair" aria-hidden="true">
                ${preview(stepsOf(name), false)}
                ${preview(stepsOf(name), true)}
              </div>
              <h3 class="rs-docs__heading">${theme.$description}</h3>
              ${muted(`data-palette="${name}"`)}
            </li>`
        )
        .join("")}
    </ul>`)
}

// ---------------------------------------------------------------------------
// Typography
// ---------------------------------------------------------------------------

/**
 * The text styles components use, made from the tokens below them. A style is
 * a set of choices, so it's listed here rather than in the JSON.
 */
const TEXT_STYLES = [
  ["Large title", "heading", "xl", "bold", "The page's name, in Page Header"],
  ["Title", "heading", "lg", "bold", "The name of a Dialog or Drawer"],
  ["Headline", "heading", "md", "semibold", "A Card, or a part of the page"],
  ["Body", "body", "sm", "regular", "Everything people read"],
  ["Label", "body", "sm", "medium", "Buttons, tabs and form labels"],
  ["Caption", "body", "xs", "regular", "Hints, dates and table headings"],
]

export const renderTextStyles = () =>
  page(`
    <ul class="rs-docs__panel rs-docs__styles">
      ${TEXT_STYLES.map(([name, family, size, weight, use]) => {
        const style = [
          `font-family: var(--rs-font-family-${family})`,
          `font-size: var(--rs-font-size-${size})`,
          `font-weight: var(--rs-font-weight-${weight})`,
          ...(family === "heading"
            ? ["letter-spacing: var(--rs-letter-spacing-tight)"]
            : []),
        ].join("; ")
        return `
          <li class="rs-docs__style">
            <span class="rs-docs__style-sample" style="${style}">${name}</span>
            <span>${use}</span>
            ${muted(`${humanise(family)} · ${size} · ${weight}`)}
          </li>`
      }).join("")}
    </ul>`)

const SAMPLE_TEXT = "Every shot, in one place"
const SAMPLE_PARAGRAPH =
  "Ride Shotgun internal tools are built from shared tokens. This paragraph wraps over several lines so the line height is easy to judge against real copy, rather than a single short line of text."

/** Each typography group maps onto the CSS property it controls. */
const TYPOGRAPHY = {
  "font-family": { property: "font-family", text: SAMPLE_TEXT },
  "font-size": { property: "font-size", text: SAMPLE_TEXT },
  "font-weight": { property: "font-weight", text: SAMPLE_TEXT },
  "line-height": { property: "line-height", text: SAMPLE_PARAGRAPH },
  "letter-spacing": { property: "letter-spacing", text: SAMPLE_TEXT },
}

export const renderTypography = () =>
  page(
    Object.entries(TYPOGRAPHY)
      .map(([group, { property, text }]) =>
        section(
          humanise(group),
          table(
            ["Sample", "Token", "Value"],
            tokensIn(group).map((token) => [
              `<p class="rs-docs__sample" style="${property}: var(${toVar(token.path)})">${escapeHtml(text)}</p>`,
              nameCell(token),
              muted(withPixels(token.value)),
            ])
          )
        )
      )
      .join("")
  )

// ---------------------------------------------------------------------------
// Size, shape and depth
// ---------------------------------------------------------------------------

/** Each scale group maps onto the visual used to preview it. */
const SCALES = {
  space: (cssVar) =>
    `<span class="rs-docs__bar" style="width: var(${cssVar})"></span>`,
  size: (cssVar) =>
    `<span class="rs-docs__square" style="width: var(${cssVar}); height: var(${cssVar})"></span>`,
  // Full width is too wide for the table, so these are a tenth of the size
  width: (cssVar) =>
    `<span class="rs-docs__bar" style="width: calc(var(${cssVar}) / 10)"></span>`,
  "border-width": (cssVar) =>
    `<span class="rs-docs__chip" style="border: var(${cssVar}) solid var(--rs-color-text-strong)"></span>`,
}

export const renderScale = (group) =>
  page(
    table(
      ["Sample", "Token", "Value"],
      tokensIn(group).map((token) => [
        SCALES[group](toVar(token.path)),
        nameCell(token),
        muted(withPixels(token.value)),
      ])
    )
  )

export const renderRadii = () =>
  tiles(
    tokensIn("radius").map(
      (token) => `
        <span class="rs-docs__tile-shape" style="border-radius: var(${toVar(token.path)})"></span>
        ${nameCell(token)}
        ${muted(withPixels(token.value))}`
    )
  )

export const renderShadows = () =>
  tiles(
    tokensIn("shadow").map(
      (token) => `
        <span class="rs-docs__tile-shape rs-docs__tile-shape--shadow" style="box-shadow: var(${toVar(token.path)})"></span>
        ${nameCell(token)}`
    )
  )

/** Tokens with nothing to look at: name, note, light and dark. */
export const renderValues = (...groups) =>
  page(
    table(
      ["Token", "Light", "Dark"],
      groups
        .flatMap(tokensIn)
        .map((token) => [
          nameCell(token),
          valueCell(token.light),
          valueCell(token.dark),
        ])
    )
  )

/** Highest first, the way the layers lie on top of each other. */
export const renderLayers = () =>
  page(`
    <ol class="rs-docs__layers">
      ${[...tokensIn("z")]
        .sort((a, b) => b.value - a.value)
        .map(
          (token) => `
            <li class="rs-docs__layer">
              <span>${nameCell(token)}</span>
              ${muted(token.value)}
            </li>`
        )
        .join("")}
    </ol>`)

// ---------------------------------------------------------------------------
// Motion
// ---------------------------------------------------------------------------

/** Draws each easing: time runs to the right, progress runs up. */
export const renderEasing = () => {
  const spring = getComputedStyle(document.documentElement)
    .getPropertyValue("--rs-motion-ease-spring")
    .replace(/^\s*linear\(|\)\s*$/g, "")
    .split(",")
    .map((stop, i) => {
      const [progress, time = i ? "100%" : "0%"] = stop.trim().split(/\s+/)
      return `${i ? "L" : "M"}${parseFloat(time)} ${100 - progress * 100}`
    })
    .join("")

  const bezier = ([x1, y1, x2, y2]) =>
    `M0 100C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`

  return tiles(
    [
      {
        path: ["motion", "ease", "spring"],
        description: "Things that travel. Goes with motion-duration-spring.",
        line: spring,
      },
      ...tokensIn("ease").map((token) => ({
        ...token,
        line: bezier(token.value),
      })),
    ].map(
      (token) => `
        <svg class="rs-docs__curve" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <path d="${token.line}" />
        </svg>
        ${nameCell(token)}`
    )
  )
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

/** The icon of the link, button or label with this name in some HTML. */
const iconOf = (html, name) => {
  const template = document.createElement("template")
  template.innerHTML = html
  const owner = [...template.content.querySelectorAll("a, button, label")].find(
    (element) =>
      (element.getAttribute("aria-label") ?? element.textContent).includes(name)
  )
  return owner.querySelector("svg").innerHTML
}

/**
 * What each icon stands for, from [html, name, meaning]. The shapes come out
 * of the components that use them, so this page can't show an old one.
 */
export const renderIconMeanings = (items) =>
  page(`
    <ul class="rs-docs__panel rs-docs__icons">
      ${items
        .map(
          ([html, name, meaning]) => `
          <li class="rs-docs__icon">
            <svg class="rs-docs__icon-shape" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${iconOf(html, name)}</svg>
            <span class="rs-docs__icon-text">
              <strong class="rs-docs__sample">${escapeHtml(name)}</strong>
              ${muted(meaning)}
            </span>
          </li>`
        )
        .join("")}
    </ul>`)

// ---------------------------------------------------------------------------
// Component tokens
// ---------------------------------------------------------------------------

/** One closed section per component, with light and dark references. */
export const renderComponentTokens = () => {
  const groups = groupBy(
    pairThemes(flatten(componentLight), flatten(componentDark)),
    ({ path }) => path[0]
  )

  return page(
    `<div class="rs-docs__accordion">${[...groups]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(
        ([component, tokens]) => `
          <details class="rs-docs__details">
            <summary class="rs-docs__summary">
              ${humanise(component)}
              ${muted(tokens.length)}
            </summary>
            ${table(
              ["Sample", "Token", "Light", "Dark"],
              tokens.map((token) => [
                token.type === "color" ? chip(token.path) : "",
                nameCell(token),
                valueCell(token.light),
                valueCell(token.dark),
              ])
            )}
          </details>`
      )
      .join("")}</div>`
  )
}
