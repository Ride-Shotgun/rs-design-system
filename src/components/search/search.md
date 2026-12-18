Finds something in what's on this page. It sits directly above the list it searches.

## When to use it

- Above a list or a table that's longer than a screen or two.
- In the large size, at the top of a page that's mostly about finding things.

## When something else is better

- **Going anywhere in the tool:** that's the [Command Menu](?path=/docs/components-navigation-command-menu--docs), behind Search in the Rail.
- **Narrowing a list by one fact**, such as the status: use a [Select](?path=/docs/components-forms-select--docs) beside it.
- **Choosing a value in a form:** use a [Combobox](?path=/docs/components-forms-combobox--docs).

## Why it looks like this

It's a capsule, while other fields have corners. This one isn't filled in as an answer: it's a tool, like the buttons and filters beside it. People also know the round field with a magnifier from everywhere else, and recognise it before they read anything.

## The words

The placeholder says where it looks: _Search projects_. People then know whether something doesn't exist, or just isn't here. It needs an `aria-label` with the same words.

## How it behaves

- **Search as people type**, after a short pause, if the list is on the page already. Otherwise wait for Return.
- **Say how many were found**, in an element with `role="status"`, so a screen reader says it too.
- **When nothing matches**, repeat the words and offer to clear them. See [Empty State](?path=/docs/components-data-display-empty-state--docs).
- Escape clears it, and so does the cross. Firefox has no cross of its own.
