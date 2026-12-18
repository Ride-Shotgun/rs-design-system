Two to five options side by side, with one always chosen. Changing it changes what's on the page, at once.

## When to use it

- To change how the same thing is shown: _List_ or _Board_, _Week_ or _Month_.
- To filter a short list: _All_ or _Unread_.
- For a setting with a few answers that aren't on and off: _Light_, _Dark_, _System_.

## When something else is better

- **Each option is a page of its own:** use a [Section Bar](?path=/docs/components-navigation-section-bar--docs).
- **Each option shows other content:** use [Tabs](?path=/docs/components-navigation-tabs--docs).
- **The labels are long, or there are more than five:** use a [Select](?path=/docs/components-forms-select--docs).
- **It's one question among others in a form:** use a [Radio Group](?path=/docs/patterns-radio-group--docs).

## Why it looks like this

All options sit in one tray, which says that they belong to one question. The chosen one is a raised key on it. It's raised and not coloured, because choosing a view isn't the main action of any page.

## The words

One word each, or an icon and a word, and about equally long. All of them the same kind: either all words or all icons.

## How it behaves

It's a group of radio buttons. Tab reaches it once, and the arrow keys change the choice. Give the `<fieldset>` a `<legend>`, so that a screen reader says what the question is.
