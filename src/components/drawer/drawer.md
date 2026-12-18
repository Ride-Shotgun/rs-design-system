A panel that slides in from the side, as high as the window. The page stays beside it.

## When to use it

- For the details of something in a list, when people will look at several, one after another.
- For many filters at once.
- For navigation on phones, from the left (`.drawer--start`).

## When something else is better

- **It's short:** use a [Dialog](?path=/docs/components-feedback-dialog--docs). A panel that's nearly empty looks unfinished.
- **People will stay for a while:** open a page. It has an address that can be sent to someone.
- **Two drawers on top of each other:** never. Open a page from the first one.

## Why it looks like this

Details are long and narrow, and so is a drawer. It comes from the right, because that's where reading goes on, and navigation comes from the left, where it lives. On a phone it leaves a strip of the page visible, so that it's clear what it lies on.

## How it behaves

It's a [Dialog](?path=/docs/components-feedback-dialog--docs) in another shape: Escape closes it, focus stays inside, and goes back to the row it came from. Closing it changes nothing. If it has fields, they need a Save button at the bottom, and that button stays in view.
