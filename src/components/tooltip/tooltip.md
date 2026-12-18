A few words that name a control when someone hesitates over it.

## When to use it

- On every [Icon Button](?path=/docs/components-actions-icon-button--docs), with its name.
- To show a shortcut: _Search, Ctrl+K_.

## When something else is better

- **People need it to do their job:** write it on the page. On a phone there's no hover, so nobody will ever see it.
- **It's longer than a line:** use a [hint](?path=/docs/components-forms-form-hint--docs) or a [Popover](?path=/docs/components-feedback-popover--docs).
- **There's something to press in it:** use a Popover. A tooltip is gone when the pointer leaves.
- **The button has words already:** leave it out. A tooltip that repeats the label is only in the way.

## Why it looks like this

It's dark on a light page and light on a dark one, so it's seen as a note on top and not as part of the page. It's small, and close to what it explains.

## How it behaves

It appears when the pointer rests on the control, and when the keyboard reaches it. Escape hides it, and it stays while the pointer is on the tooltip itself, for people who enlarge their screen and have to move there to read it.
