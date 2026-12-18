A list of actions that opens from a button. It keeps rare things close without keeping them in view.

## When to use it

- For the less common actions of a row, a card or a page: rename, duplicate, move, delete.
- For a button that can make several kinds of things, such as _Create_.
- For the account menu in the Rail.

## When something else is better

| For                        | Use                                                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| The main action            | A [Button](?path=/docs/components-actions-button--docs), in view                                               |
| Choosing a value           | [Select](?path=/docs/components-forms-select--docs)                                                            |
| Only one or two actions    | Buttons. A menu with one item is a click for nothing                                                           |
| Places to go               | [Rail](?path=/docs/components-navigation-rail--docs) or [Sidebar](?path=/docs/components-layout-sidebar--docs) |
| Anything with fields in it | [Popover](?path=/docs/components-feedback-popover--docs)                                                       |

## What goes in it, and in what order

- **The most used first**, and what deletes last, after a line. The line is there for the hand that slips.
- **Up to about seven items.** Use lines to make groups if there are more.
- **An ellipsis (…)** after a name says that it will ask for something first. _Rename…_ opens a field; _Duplicate_ just does it.
- **What can't be used right now is greyed out**, not gone. People then learn what exists, and that it isn't their mistake. What they're never allowed to do is left out.
- **Red is only for what can't be undone.** _Sign out_ isn't red: nothing is lost.

## Why it looks like this

It's glass, with a shadow, because it lies on top for a moment. The page shines through a little, so it's clear that nothing has been left. It grows out of its button, which answers where it came from. Items are as high as a small button, because that's what they are.

## How it behaves

- It opens below its button, and above it if there's no room.
- Arrow keys move through the items, a letter jumps to the next one that starts with it, and Enter chooses. Escape or a click elsewhere closes it, and focus goes back to the button.
- Choosing fires `menu:select` with the item's `data-value`.
