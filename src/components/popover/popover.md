A small panel that belongs to one button. It opens beside it, and goes away at the next click elsewhere.

## When to use it

- For a quick choice or a little information that's only needed now and then: themes, notifications, sharing.
- For one or two fields that take effect at once.

## When something else is better

- **It's a list of actions:** use a [Dropdown Menu](?path=/docs/components-actions-dropdown-menu--docs).
- **It's only a few words:** use a [Tooltip](?path=/docs/components-data-display-tooltip--docs).
- **Something could be lost** when it closes: use a [Dialog](?path=/docs/components-feedback-dialog--docs). A popover closes with a click anywhere, and that must never cost anybody their work.

## Why it looks like this

It's close to its button, so there's no need for a title bar or an arrow to say where it came from. The page isn't made darker, because nothing has to be decided: people can simply go on.

## How it behaves

- It opens below the button, and finds another side if there's no room. `--end` is for buttons on the right, and `--side` for the Rail.
- Escape or a click elsewhere closes it, and focus goes back to the button.
- On phones it stays a popover, and gets as wide as it can.
- Only one is open at a time. The browser closes the others.
