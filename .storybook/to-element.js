/** Turns a component's HTML file (a string, from Vite's ?raw) into an element. */
export const toElement = (html) => {
  const template = document.createElement("template")
  template.innerHTML = html.trim()
  return template.content.firstElementChild
}
