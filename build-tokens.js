/**
 * Builds the RS design tokens (DTCG JSON in /tokens) into CSS custom properties.
 *
 *   tokens.light.css  every token, under :root
 *   tokens.dark.css   only the dark overrides, under :root[data-theme="dark"]
 *   tokens.themes.css the colour themes, under [data-palette="…"]
 *
 * A colour theme is one entry in tokens/themes.json: a ramp of colours, the
 * same steps in every theme. semantic.themes.{light,dark}.json map those
 * steps onto the semantic tokens once, for all themes. With no data-palette
 * (or an unknown one) the Ride Shotgun brand colours apply.
 *
 * data-palette goes on <html>. On anything inside the page it only changes the
 * semantic colours there, which is how the Theme Picker draws each theme.
 *
 * References are kept as var() so the output reads like the hand-written file.
 */
import { readFileSync, writeFileSync } from "node:fs"
import StyleDictionary from "style-dictionary"

const BUILD_PATH = "src/tokens/generated/"

const LIGHT = [
  "tokens/primitives.json",
  "tokens/semantic.light.json",
  "tokens/component.light.json",
]
const DARK = ["tokens/semantic.dark.json", "tokens/component.dark.json"]

// --rs-{path joined with hyphens}: names match the existing CSS exactly
StyleDictionary.registerTransform({
  name: "name/rs",
  type: "name",
  transform: (token, config) => [config.prefix, ...token.path].join("-"),
})

// ["DM Sans", "sans-serif"] -> "DM Sans", sans-serif
StyleDictionary.registerTransform({
  name: "fontFamily/rs-css",
  type: "value",
  filter: (token) => (token.$type ?? token.type) === "fontFamily",
  transform: (token) => {
    const value = token.$value ?? token.value
    if (!Array.isArray(value)) return value
    return value.map((f) => (f.includes(" ") ? `"${f}"` : f)).join(", ")
  },
})

const cssPlatform = (destination, selector, filter) => ({
  css: {
    prefix: "rs",
    transforms: [
      "name/rs",
      "fontFamily/rs-css",
      "cubicBezier/css",
      "shadow/css/shorthand",
    ],
    buildPath: BUILD_PATH,
    files: [
      {
        destination,
        format: "css/variables",
        ...(filter && { filter }),
        options: { selector, outputReferences: true },
      },
    ],
  },
})

const light = new StyleDictionary({
  usesDtcg: true,
  source: LIGHT,
  platforms: cssPlatform("tokens.light.css", ":root"),
})

// Light tokens are included so references resolve, but only the dark
// files' own tokens are written out. Style Dictionary may warn that the
// output references filtered-out tokens; that's expected, since they're
// defined in tokens.light.css at runtime.
const dark = new StyleDictionary({
  usesDtcg: true,
  log: { warnings: "disabled" },
  include: LIGHT,
  source: DARK,
  platforms: cssPlatform(
    "tokens.dark.css",
    ':root[data-theme="dark"]',
    (token) => token.isSource
  ),
})

await light.buildAllPlatforms()
await dark.buildAllPlatforms()

// ---------------------------------------------------------------------------
// Colour themes
// ---------------------------------------------------------------------------

const readTokens = (file) => JSON.parse(readFileSync(file, "utf8"))
const themes = readTokens("tokens/themes.json")
const names = Object.keys(themes)

const leafPaths = (node, path = []) =>
  "$value" in node
    ? [path.join(".")]
    : Object.entries(node)
        .filter(([key]) => !key.startsWith("$"))
        .flatMap(([key, child]) => leafPaths(child, [...path, key]))

// A step or a mapping missing on one side would silently fall back to the
// brand colours, so stop the build instead
const assertSameTokens = (label, a, b) => {
  const [left, right] = [leafPaths(a), leafPaths(b)]
  const odd = [
    ...left.filter((path) => !right.includes(path)),
    ...right.filter((path) => !left.includes(path)),
  ]
  if (odd.length) throw new Error(`${label}: not in both: ${odd.join(", ")}`)
}

const MAPPING = {
  light: "tokens/semantic.themes.light.json",
  dark: "tokens/semantic.themes.dark.json",
}

names.forEach((name) =>
  assertSameTokens(`Theme "${name}"`, themes[names[0]], themes[name])
)
assertSameTokens(
  "Theme mapping",
  readTokens(MAPPING.light),
  readTokens(MAPPING.dark)
)

/** CSS for the tokens in `theme`, or for `mapping` when it's given. */
const formatTheme = async (selector, theme, mapping) => {
  const dictionary = new StyleDictionary({
    usesDtcg: true,
    log: { warnings: "disabled" },
    include: LIGHT,
    ...(mapping && { source: [mapping] }),
    tokens: { color: { theme } },
    platforms: {
      css: {
        prefix: "rs",
        transforms: ["name/rs"],
        files: [
          {
            destination: "themes.css",
            format: "css/variables",
            filter: (token) =>
              mapping ? token.isSource : token.path[1] === "theme",
            options: {
              selector,
              outputReferences: true,
              showFileHeader: false,
            },
          },
        ],
      },
    },
  })
  const [{ output }] = await dictionary.formatPlatform("css")
  return output.trim()
}

const paletteOf = (name) => `[data-palette="${name}"]`
const anyPalette = `:is(${names.map(paletteOf).join(", ")})`
const LIGHT_PAGE = ":is(:root, :root *)"
const DARK_PAGE = ':is(:root[data-theme="dark"], :root[data-theme="dark"] *)'

const blocks = [
  await formatTheme(LIGHT_PAGE + anyPalette, themes[names[0]], MAPPING.light),
  await formatTheme(DARK_PAGE + anyPalette, themes[names[0]], MAPPING.dark),
]
for (const name of names) {
  blocks.push(await formatTheme(LIGHT_PAGE + paletteOf(name), themes[name]))
}

/** The brand colours again, for data-palette="brand" inside another theme. */
const brandBlock = (selector, ...files) => {
  const sources = files.map(readTokens)
  const valueOf = (path) =>
    sources
      .map((source) => path.split(".").reduce((at, key) => at?.[key], source))
      .find(Boolean).$value
  const lines = leafPaths(readTokens(MAPPING.light)).map((path) => {
    const name = path.replaceAll(".", "-")
    const value = valueOf(path).replace(
      /^\{(.+)\}$/,
      (_, reference) => `var(--rs-${reference.replaceAll(".", "-")})`
    )
    return `  --rs-${name}: ${value};`
  })
  return `${selector} {\n${lines.join("\n")}\n}`
}
const brand = paletteOf("brand")
blocks.push(
  brandBlock(`:root ${brand}`, "tokens/semantic.light.json"),
  brandBlock(
    `:root[data-theme="dark"] ${brand}`,
    "tokens/semantic.dark.json",
    "tokens/semantic.light.json"
  )
)

writeFileSync(
  `${BUILD_PATH}tokens.themes.css`,
  `/**\n * Do not edit directly, this file was auto-generated.\n */\n\n${blocks.join("\n\n")}\n`
)
console.log(`✔︎ ${BUILD_PATH}tokens.themes.css (${names.length} themes)`)
