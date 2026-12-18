The name of a field or a group. It's above the field, and it's always there.

## When to use it

- On every field, as a `<label>`.
- On every group of checkboxes or radio buttons, as a `<legend>`.

There is no field without one. In a place as tight as a filter row, the label may be invisible (`aria-label`), and only if the field itself says what it is.

## Why it looks like this

- **Above the field**, not beside it. The eye goes straight down the form, and a long word in another language still fits.
- **8px from its own field and 24px from the one before.** The distance alone says which field it belongs to.
- **Medium weight**, so the names of the fields can be found quickly among what's been typed into them.

## The words

One to three words, without a colon: _Delivery address_. Not a question, and no _Please enter_.

Required fields have an asterisk. Add `required` to the field too, so that screen readers say it. If almost everything is required, write _(optional)_ on the others instead: the exception is what people need to see.
