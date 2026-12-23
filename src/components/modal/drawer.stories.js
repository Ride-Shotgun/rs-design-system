// The modal's own HTML files, shown as drawers: each story adds
// .modal--drawer to the same markup the Modal stories use, so the two
// can't drift apart. Shared code is in modal.story-helpers.js.
//
// The drawer slides in each time a story renders. In the docs preview it
// sits in a fixed-height area rather than against the window's edge.
import modal from "./modal.html?raw"
import modalAlert from "./modal-alert.html?raw"
import {
  applyShellArgs,
  drawerBackdrop,
  hideShellArgs,
  openDialog,
  shellArgs,
  shellArgTypes,
  source,
  workspaceGroup,
} from "./modal.story-helpers.js"

const drawer = { drawer: true }

export default {
  title: "Components/Overlays/Drawer",
  tags: ["autodocs"],
  render: (args) => applyShellArgs(openDialog(modal, drawer), args).outerHTML,
  decorators: [drawerBackdrop],
  parameters: {
    docs: {
      description: {
        component: [
          "A modal shown full height against the right edge of the window, sliding in as it opens. It's the Modal component with `.modal--drawer` added: the same markup, behaviour and size options, so any modal can be either.",
          '`<dialog class="modal modal--drawer">`, opened with `showModal()`. The rest of the page is inert until it closes, and Escape closes it.',
          "Shown here open in a fixed-height area, so the page and controls stay usable; the buttons don't close it.",
        ].join("\n\n"),
      },
      source,
    },
  },
  argTypes: shellArgTypes,
  args: shellArgs,
}

// A form in the body, submitted from the footer
export const Default = {}

// A body taller than the drawer: it scrolls between the header and footer
export const Scrolling = {
  render: (args) => {
    const el = applyShellArgs(openDialog(modal, drawer), args)
    el.querySelector(".modal__body .form").append(workspaceGroup())
    return el.outerHTML
  },
}

// The confirmation from modal-alert.html, as a drawer. The shell options
// don't apply, so its controls are hidden.
export const Alert = {
  render: () => openDialog(modalAlert, drawer).outerHTML,
  argTypes: hideShellArgs,
}
