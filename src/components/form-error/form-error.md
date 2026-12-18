Says what's wrong with a field, and how to put it right.

## When to use it

- Directly under the field with the mistake, after people leave it, or when they press Save.

## When something else is better

- **It isn't about one field**, for example because the server can't be reached: use an [Alert](?path=/docs/components-feedback-alert--docs) above the form.
- **It can be known before**, such as a limit: say it in a [hint](?path=/docs/components-forms-form-hint--docs), and there may be no error.

## Why it looks like this

It's where the mistake is, so nobody has to look for it. The field gets a red line, which is quick to spot in a long form, and the words do the rest. Red alone isn't enough: some people don't see it, and nobody can tell from a colour what to do.

## The words

Say what to do: _Enter a date after 12 March 2027_. Leave out _invalid_, _error_ and _failed_. They sound like a machine, and they don't help.

## What it needs

1. `.form-field--error` on the field, for the red line.
2. `aria-invalid="true"` on it, so a screen reader says that it's wrong.
3. `aria-describedby` with the id of the message, so it says why.

Take all three away at the moment it's fixed. Don't wait until Save. If several fields are wrong, move focus to the first.
