// A pattern is plain HTML that composes existing components. The markup
// uses the component classes unchanged; the pattern only adds its own
// block (.card-grid) for layout.
//
// card-grid.html is a short example to copy. The story fills the grid
// with any card type, from that card's own HTML file, so the layout can
// be checked against each of them.
import cardGrid from "./card-grid.html?raw"
import assetCard from "../../components/asset-card/asset-card.html?raw"
import collectionCard from "../../components/collection-card/collection-card.html?raw"
import endpointCard from "../../components/endpoint-card/endpoint-card.html?raw"
import monitorCard from "../../components/monitor-card/monitor-card.html?raw"
import serviceCard from "../../components/service-card/service-card.html?raw"
import statCard from "../../components/stat-card/stat-card.html?raw"

const CARDS = {
  stat: statCard,
  service: serviceCard,
  monitor: monitorCard,
  endpoint: endpointCard,
  collection: collectionCard,
  asset: assetCard,
}

const render = ({ columns, card, count }) => {
  const template = document.createElement("template")
  template.innerHTML = cardGrid.trim()
  const el = template.content.firstElementChild

  el.classList.replace("card-grid--3", `card-grid--${columns}`)
  el.innerHTML = Array.from(
    { length: count },
    () => `<li class="card-grid__item">${CARDS[card].trim()}</li>`
  ).join("\n")

  return el.outerHTML
}

export default {
  title: "Patterns/Card Grid",
  tags: ["autodocs"],
  render,
  parameters: {
    docs: {
      description: {
        component:
          "Arranges cards in two, three or four equal columns, with extra cards wrapping onto new rows. One column below 960px. Cards fill their cell, and cards in a row stretch to the same height.",
      },
    },
  },
  argTypes: {
    columns: {
      control: {
        type: "inline-radio",
        labels: { 2: "Two", 3: "Three", 4: "Four" },
      },
      options: [2, 3, 4],
    },
    card: {
      name: "Card type",
      description: "Fills the grid with this card, from its own HTML file.",
      control: {
        type: "select",
        labels: {
          stat: "Stat",
          service: "Service",
          monitor: "Monitor",
          endpoint: "Endpoint",
          collection: "Collection",
          asset: "Asset",
        },
      },
      options: Object.keys(CARDS),
      table: { category: "Grid contents" },
    },
    count: {
      name: "Number of cards",
      control: { type: "range", min: 1, max: 12, step: 1 },
      table: { category: "Grid contents" },
    },
  },
  args: {
    columns: 3,
    card: "stat",
    count: 6,
  },
}

export const Default = {}
