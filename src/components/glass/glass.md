The material of things that float over the page for a while. A little of the page shows through.

## When to use it

Nearly never by hand. Menus, dialogs, toasts, tooltips and bars are glass already. `.glass` is for a floating surface that has no component.

## When something else is better

- **People read it for longer than a moment:** use a [Card](?path=/docs/components-layout-card--docs).
- **It's on something that's glass already:** use no surface at all. Two layers of blur only make mud.

## Why it looks like this

A solid panel looks like a new place. Glass says that people are still where they were, and that the page is waiting underneath. The blur is strong, so that shapes are gone and only colour is left, and text on top stays readable. The thin line of light along the edge is what makes it look like a sheet instead of a fog.

The more there is to read, the thicker it is. `--thick` is for small text. `--clear` is nearly invisible, with white text, and works only over a dark picture.

[Depth and glass](?path=/docs/foundations-depth-and-glass--docs) explains where it belongs, and what people get who've asked for less transparency.
