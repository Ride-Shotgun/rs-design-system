How far something has got. People use it to decide whether to wait.

## When to use it

- For something that takes longer than about five seconds: an upload, an export.
- For how much of a job is done: _14 of 20 shots approved_.

## When something else is better

- **It takes a few seconds:** use a busy [Button](?path=/docs/components-actions-button--docs) or a [Skeleton](?path=/docs/components-data-display-skeleton--docs).
- **It takes minutes:** let people leave, and send a [notification](?path=/docs/components-feedback-notifications--docs) when it's done.

## Why it looks like this

A length is understood at a glance, and a percentage has to be read. The bar is thin, because it isn't the content, and it always fills from the same side. It's the primary colour, since nothing here is a main action.

## The words

Write beside it what's happening, and how much is left: _Uploading, 2 minutes left_. If you don't know, say what has been done: _14 of 20_.

## Be honest

- If you don't know how far it is, leave out `value`. The bar then moves without claiming anything.
- Never go backwards, and never wait at 99%. People believe in bars only as long as they tell the truth.
- If it can be stopped, put Cancel next to it.
