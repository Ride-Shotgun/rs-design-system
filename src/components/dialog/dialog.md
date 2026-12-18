A short task that has to be finished or cancelled before going on.

## When to use it

- To make or change something small, with up to about five fields: a new project, a new name.
- Only because someone pressed a button. A dialog that opens on its own takes the words out of someone's hands.

## When something else is better

| If                                             | Use                                                                |
| ---------------------------------------------- | ------------------------------------------------------------------ |
| It's only a question                           | [Confirmation](?path=/docs/components-feedback-confirmation--docs) |
| People need to see the page while they do it   | [Drawer](?path=/docs/components-feedback-drawer--docs)             |
| It's a quick choice that belongs to one button | [Popover](?path=/docs/components-feedback-popover--docs)           |
| It has steps, or someone may want a link to it | A page                                                             |

[Dialogs and panels](?path=/docs/guidelines-dialogs-and-panels--docs) helps to decide.

## Why it looks like this

It's in the middle, above everything, and the page behind it gets darker. That says _this first_. It's still glass, so it also says _you haven't left_. It has the largest corners of all, because it's the largest thing that floats.

The title is at the top and the buttons are at the bottom right, where reading ends. If the content is long, only the content scrolls, and the buttons stay in view.

## Closing it

- **There's always a Cancel button**, and Escape does the same.
- **A click outside closes it only if nothing can be lost.** Add `closedby="any"` for that. Leave it out if there's a form in it.
- **If something's been typed, ask before throwing it away.** Listen to the dialog's `cancel` event, call `preventDefault()`, and ask.
- **Focus goes back to the button that opened it.** The browser does this.
