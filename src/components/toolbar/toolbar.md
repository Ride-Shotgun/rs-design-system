A few controls on one piece of glass that stays in reach while the page moves underneath.

## When to use it

- For the tools of something that fills the page, such as a canvas, a picture or a video.
- At the top right on phones, for Search, Notifications, Appearance and Account.

## When something else is better

- **Actions for a page:** put them in the [Page Header](?path=/docs/components-layout-page-header--docs).
- **Actions for selected rows:** [Data Table](?path=/docs/components-data-display-data-table--docs) has its own.
- **Search and filters:** put them in a row above what they change, on the page itself.

## Why it looks like this

It's one capsule, because the controls on it belong to the same thing. It's glass, because it lies on top of the work and shouldn't cut a piece out of it. The buttons on it are ghost buttons: glass on glass would be two layers of blur.

## What goes in it

Three to five controls. Put the ones that are used most at the ends, where they're easiest to hit, and the main one last, if there is one. Name the group with `role="group"` and an `aria-label`.
