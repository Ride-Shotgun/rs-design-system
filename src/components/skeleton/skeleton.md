Keeps a place for content that's on its way, in the shape it will have.

## When to use it

- When a page or a card takes longer than about half a second to load.

## When something else is better

- **It's quicker than that:** show nothing. A flash of grey makes it feel slower.
- **An action is running:** use a busy [Button](?path=/docs/components-actions-button--docs).
- **It takes longer than about five seconds:** use [Progress](?path=/docs/components-feedback-progress--docs).
- **Content is being refreshed:** keep the old content on the page until the new one is there.

## Why it looks like this

It has the shape of what's coming, so nothing jumps when it arrives, and people can already move to where they want to look. Roughly right is enough. Draw three lines, not every word.

It fades slowly in and out, to say that something is still happening. If people have asked for less motion, it stands still.

## For screen readers

Hide the grey shapes with `aria-hidden="true"`, put `aria-busy="true"` on the region, and say _Loading_ once in text that's only for them.
