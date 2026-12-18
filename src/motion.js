/**
 * Motion that CSS can't do: moving things from where they were to where they
 * are now. It reads the same spring token as the CSS, and does nothing when
 * people ask for less motion.
 */

export const prefersLessMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** The spring as { duration, easing }, for element.animate(). */
export const springOptions = () => {
  const styles = getComputedStyle(document.documentElement)
  const read = (part) =>
    styles.getPropertyValue(`--rs-motion-${part}-spring`).trim()
  // A minifier may have turned 420ms into .42s
  const duration = read("duration")
  const seconds = parseFloat(duration) || 0
  return {
    duration: duration.endsWith("ms") ? seconds : seconds * 1000,
    easing: read("ease") || "ease-out",
  }
}

/**
 * Makes a change to the page, then lets each element glide from its old
 * place to its new one.
 *
 *   glide(rows, () => body.append(...sorted))
 */
export const glide = (elements, change) => {
  if (prefersLessMotion()) return change()

  const before = new Map(
    [...elements].map((element) => [element, element.getBoundingClientRect()])
  )
  change()

  const options = springOptions()
  before.forEach((old, element) => {
    if (!element.isConnected) return
    const now = element.getBoundingClientRect()
    const [x, y] = [old.left - now.left, old.top - now.top]
    if (!x && !y) return
    element.animate([{ translate: `${x}px ${y}px` }, { translate: "0 0" }], {
      ...options,
      // So it starts from wherever it had got to if it was still moving
      composite: "replace",
    })
  })
}
