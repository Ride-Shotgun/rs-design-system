// Shows the spring moving. Not a component: nothing to copy from here but the
// token names.
import "./motion.css"
import { toElement } from "../../.storybook/to-element.js"

export default { title: "Foundations/Motion", tags: ["!autodocs"] }

export const Spring = {
  render: () => {
    const el = toElement(`<div class="motion-demo">
      <div class="motion-demo__track"><div class="motion-demo__ball"></div></div>
      <button class="btn btn--lg btn--secondary-stroke" type="button">Move it</button>
    </div>`)
    el.querySelector("button").addEventListener("click", () =>
      el.classList.toggle("motion-demo--there")
    )
    return el
  },
}
