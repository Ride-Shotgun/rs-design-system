// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
//
//   modal.html        the general modal: header, body with a form, footer
//   modal-alert.html  the centred confirmation
//
// drawer.stories.js shows the same files as drawers. Shared code is in
// modal.story-helpers.js.
import modal from "./modal.html?raw"
import modalAlert from "./modal-alert.html?raw"
import {
  applyShellArgs,
  hideShellArgs,
  modalBackdrop,
  openDialog,
  shellArgs,
  shellArgTypes,
  source,
  workspaceGroup,
} from "./modal.story-helpers.js"

export default {
  title: "Components/Overlays/Modal",
  tags: ["autodocs"],
  render: (args) => applyShellArgs(openDialog(modal), args).outerHTML,
  decorators: [modalBackdrop],
  parameters: {
    docs: {
      description: {
        component: [
          "A `<dialog>` opened with `showModal()`: centred over the page, with the rest of the page inert until it closes. A header, a body that holds any content and scrolls when it's too tall, and a footer for actions.",
          'Open and close it with buttons, no JS: `commandfor="id"` with `command="show-modal"` or `command="close"`. A close button\'s value becomes `dialog.returnValue`.',
          "Add `.modal--drawer` to show any modal as a drawer instead: see Drawer.",
          "Shown here open in place, so the page and controls stay usable; the buttons don't close it.",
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

// A body taller than the modal: it scrolls between the header and footer
export const Scrolling = {
  render: (args) => {
    const el = applyShellArgs(openDialog(modal), args)
    el.querySelector(".modal__body .form").append(workspaceGroup())
    return el.outerHTML
  },
}

// A centred confirmation, from modal-alert.html. The shell options don't
// apply, so its controls are hidden.
export const Alert = {
  render: () => openDialog(modalAlert).outerHTML,
  argTypes: hideShellArgs,
}
