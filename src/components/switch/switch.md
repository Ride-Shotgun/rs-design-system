Turns something on or off, straight away. Like the one on the wall, it needs no Save button.

## When to use it

- In settings, for something that works on its own: _Desktop alerts_, _Weekly summary_.

## When something else is better

- **It waits for a Save button:** use a [Checkbox](?path=/docs/components-forms-checkbox--docs). A switch that's on, in a form that isn't saved, is a lie.
- **The choice isn't on or off:** use a [Segmented Control](?path=/docs/components-forms-segmented-control--docs). _Weekly_ and _Daily_ aren't opposites, so nobody knows which side is which.
- **It does something once:** use a [Button](?path=/docs/components-actions-button--docs).

## Why it looks like this

The knob has a place to be, so its state can be seen without any colour. The colour only makes it quicker to find the ones that are on. It's the primary colour and not the accent, because a page of settings with ten accent-coloured switches would have ten main actions.

## The label

Name the thing, not the action: _Desktop alerts_. It then reads right in both states. Add a line below it if people need to know what they'll get.

## How it behaves

The change has to happen at once. If the server says no, switch it back and say why, in a [Toast](?path=/docs/components-feedback-toast--docs).
