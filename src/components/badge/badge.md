One or two words that say how something is going. People should be able to scan a column of them.

## When to use it

- For the status of a thing: _In progress_, _Approved_, _Overdue_.
- For a count on an icon (`.badge--count`): how many are waiting.

## When something else is better

- **It's about the whole page:** use an [Alert](?path=/docs/components-feedback-alert--docs).
- **It can be pressed:** use a [Button](?path=/docs/components-actions-button--docs). A badge looks like one, only smaller, so never make it one.
- **Every row has the same one:** leave it out. It says nothing then.

## Why it looks like this

It's a small capsule of soft colour with dark words in the same hue. The words say it, and the colour makes it quick to find. A strong colour would make twenty rows look like twenty alarms.

## Choosing a colour

The colour follows the meaning and is the same in every theme and every tool. [Using colour](?path=/docs/foundations-colour-using-colour--docs) has the list. If you aren't sure, it's neutral.

## The words

One or two, and the same ones everywhere. They describe a state, not an action: _Approved_, not _Approve_.

## A count

It says how many things wait for this person, and it goes away when there are none. Say it in the name of the control too: _Notifications, 2 unread_. Above 99, write _99+_. Nobody needs to know that it's 143.
