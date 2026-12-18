What happened while you were doing something else. Every tool has it behind the bell in the Rail.

## When to use it

- When **another person** did something that concerns this one: a comment, a request for approval, a project shared with them.
- When **something finished or failed** while they weren't watching, such as an export.

## When something else is better

- **It's the result of what they just did:** use a [Toast](?path=/docs/components-feedback-toast--docs).
- **It has to be known on this page:** use an [Alert](?path=/docs/components-feedback-alert--docs).
- **You'd like them to come back:** don't. Once the bell has rung for nothing, people stop looking at it.

## Why it looks like this

It opens beside the bell, over the page, because looking at it isn't a reason to leave. The newest is at the top. What's new has a dot and a bold title: the dot is found at a glance, and the bold title works without colour. The picture shows who it was, since that decides whether it's read now or later.

The bell has a number and not only a dot. People want to know whether it's one or twelve.

## Each one

A notification says who did what to which thing: _Jo Lee commented on Spring campaign_. It's a link that leads to exactly that comment. Opening it marks it as read.

## How it behaves

- _All_ and _Unread_ filter the list. _Mark all as read_ clears the count.
- When there's nothing new, it says so: _You're all caught up_.
- `notifications:read` tells you which ones have been read, so that the server knows too.
- What people hear about is their choice. Put it in Settings.
