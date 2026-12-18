The sections of one place, such as Admin. Each one is a page of its own.

## When to use it

- When a place in the [Rail](?path=/docs/components-navigation-rail--docs) has two to seven sections that people go back and forth between.

## When something else is better

- **They're views of the same thing:** use [Tabs](?path=/docs/components-navigation-tabs--docs). The title stays the same there, and here it changes.
- **They filter one list:** use a [Segmented Control](?path=/docs/components-forms-segmented-control--docs).
- **There are more than seven:** make groups, or use a [Sidebar](?path=/docs/components-layout-sidebar--docs).

## Why not in the Rail?

Admin has Users, Services, Tenants, Clients and Projects. In the Rail they would be five more places that most people never open. In a menu, going from one to another would take two clicks, and the others would be out of sight. Here they're one click apart, and everybody else has one place less to think about.

## Why it looks like this

It's above the title, because choosing a section changes everything below it, the title too. It looks like a segmented control, as it does the same job: one of a few, all in view. The icons help people who switch often, and the names everyone else.

## How it behaves

- Each section is a link with its own address. It can be bookmarked, sent and opened in a new tab.
- The place in the Rail opens the first section. There's no start page that only lists them.
- Leave out the sections someone can't open. If there's only one left, leave out the bar.
- On a phone it scrolls sideways. The one that's cut off at the edge shows that there's more.
- Mark the open one with `aria-current="page"`, and name the bar after the place: `aria-label="Admin"`.
