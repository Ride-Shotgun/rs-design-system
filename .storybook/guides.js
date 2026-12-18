/**
 * The guidance for each component: name.md, beside name.stories.js. It's found
 * by its name, so a new component only needs the file.
 */
const guides = import.meta.glob("../src/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
})

/**
 * { lead, rest } for a story file, such as ./src/components/card/card.stories.js.
 * The lead is everything above the first heading: what the component is.
 */
export const guideFor = (storyFile = "") => {
  const path = storyFile
    .replace(/^\.\//, "../")
    .replace(/\.stories\.js$/, ".md")
  const guide = guides[path] ?? ""
  const start = guide.search(/^## /m)
  return start < 0
    ? { lead: guide, rest: "" }
    : { lead: guide.slice(0, start), rest: guide.slice(start) }
}
