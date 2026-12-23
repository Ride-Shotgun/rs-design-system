// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import monitorCard from "./monitor-card.html?raw"

// Service Status modifier -> label, as in the Service Status story
const STATUSES = {
  online: "Online",
  degraded: "Degraded",
  offline: "Offline",
}

// Arg name -> metric label in the HTML
const METRICS = {
  instances: "Instances",
  traffic: "Traffic",
  p95: "p95",
  errors: "5xx",
}

const render = ({ name, status, sparkline, ...metrics }) => {
  const template = document.createElement("template")
  template.innerHTML = monitorCard.trim()
  const el = template.content.firstElementChild

  el.querySelector(".card__title").textContent = name

  const pill = el.querySelector(".service-status")
  pill.classList.replace("service-status--online", `service-status--${status}`)
  pill.textContent = STATUSES[status]

  // An empty value leaves the <dd> empty, which the CSS shows as a dash
  el.querySelectorAll(".monitor-card__metric").forEach((metric) => {
    const label = metric.querySelector("dt").textContent
    const arg = Object.keys(METRICS).find((key) => METRICS[key] === label)
    metric.querySelector(".monitor-card__value").textContent = metrics[arg]
  })

  if (!sparkline) el.querySelector(".monitor-card__sparkline").remove()

  return el.outerHTML
}

// Cards fill their container; this keeps the story at a typical card width
const cardWidth = (story) => `<div style="max-width: 24rem">${story()}</div>`

const metricArg = (label) => ({
  name: label,
  control: "text",
  description: "Leave empty to show a dash.",
  table: { category: "Metrics" },
})

export default {
  title: "Components/Cards/Monitor Card",
  tags: ["autodocs"],
  render,
  decorators: [cardWidth],
  parameters: {
    docs: {
      description: {
        component:
          "Live health of one service: status, a few metrics and an optional sparkline. Built on the base card; the status is the Service Status component, unchanged. A metric with no value shows a dash.",
      },
    },
  },
  argTypes: {
    name: { control: "text" },
    status: {
      control: { type: "inline-radio", labels: STATUSES },
      options: Object.keys(STATUSES),
    },
    sparkline: {
      control: "boolean",
      description: "Static inline SVG supplied by the app.",
    },
    instances: metricArg(METRICS.instances),
    traffic: metricArg(METRICS.traffic),
    p95: metricArg(METRICS.p95),
    errors: metricArg(METRICS.errors),
  },
  args: {
    name: "Service name",
    status: "online",
    sparkline: true,
    instances: "2/2",
    traffic: "0.91/s",
    p95: "",
    errors: "",
  },
}

export const Default = {}
