One question, before something that can't be taken back.

## When to use it

- Before deleting something for good, sending something to a client, or taking something away from other people.

## When something else is better

- **It can be undone:** do it, and offer Undo in a [Toast](?path=/docs/components-feedback-toast--docs). That's better nearly every time. A question costs everyone a moment. Undo costs only the one who made a mistake.
- **It's an everyday action:** don't ask. After a week, people press _OK_ before they've read the question, and then it protects nobody.
- **It needs more than a yes:** use a [Dialog](?path=/docs/components-feedback-dialog--docs).

## The words

People read the title and the buttons, and skip the rest. So those two have to be enough.

- **The title asks**, with the name of the thing: _Delete "Spring campaign"?_
- **The text says what will happen**, with numbers: _Its 20 shots and all comments will be deleted. This can't be undone._
- **The button repeats the verb:** _Delete project_. Never _Yes_ or _OK_.

## Why it looks like this

It's small, in the middle, and the page behind it is darker, because it's the only thing that counts now. The red button is used only if something is lost. If it isn't, such as when something is sent, the button has the accent colour.

## How it behaves

Focus starts on Cancel, so that pressing Enter out of habit does nothing. Escape also means no. `confirmAction` gives you the answer as true or false.
