# Ride Shotgun Design System

**NOTE: This is a work in-progress**

The intention of this design system is to provide a consistent baseline UI for any and all internal applications we use at Ride Shotgun.

## Working on it

```
npm install
npm run storybook
```

Start with **Foundations › Overview** in Storybook.

| In Storybook                              | What it answers                                                                                |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Foundations**                           | Why things look and work the way they do: size, shape, colour, depth, motion, words            |
| **Guidelines**                            | Which component to use and when: navigation, actions, controls, forms, dialogs, feedback, data |
| **Components**, **Patterns**, **Layouts** | The parts themselves, each with when to use it, why it's made that way, and its HTML to copy   |

The look follows our dashboard: quiet pages, one main action, and colour only
where it means something. **Layouts › App Shell** shows it on whole pages.

## What a component is made of

```
src/components/button/
  button.css          styles. The comment at the top is for developers
  button.html         the HTML people copy, and the source of truth
  button.md           when to use it and why. Shown on its page in Storybook
  button.stories.js   the examples
  button.js           only if it needs behaviour. Start it from src/init.js
```

In `button.md`, what comes before the first heading becomes the introduction.
Link to another page with `?path=/docs/` and the page's id.

## Checks

| Command                  | What it checks                                                                                                                                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint:css`       | Token use, naming and order in the CSS                                                                                                                                                                                     |
| `npm run check:contrast` | Every colour pair, in every theme, light and dark, on glass too                                                                                                                                                            |
| `npm test`               | WCAG 2.2 AA on every story, keyboard and mouse in Chrome, Firefox and Safari's engine, what people get who ask for less motion, less transparency or more contrast, and that every component has guidance whose links work |
| `npm run test:visual`    | Screenshots of every story against the saved ones                                                                                                                                                                          |

The tests need their browsers once: `npx playwright install`.

When a screenshot test fails, look at the report it opens. If the change is one
you meant, save the new pictures with `npm run test:visual:update` and commit
them. Each operating system has its own set.

## Where Storybook runs

In Kubernetes, at internal addresses only. There is no login, so don't give
either one a public hostname.

| Version  | Address                | Updates when                                      | ArgoCD reads                     |
| -------- | ---------------------- | ------------------------------------------------- | -------------------------------- |
| Dev      | `http://192.168.7.176` | `dev_version` in `.release.yaml` changes on `dev` | Branch `deploy-dev`, `k8s/dev`   |
| Released | `http://192.168.7.177` | `version` in `.release.yaml` changes on `main`    | Branch `main`, `k8s` (top level) |

Merging `dev` into `main` releases nothing until `version` changes too. The
release workflow then updates the version everywhere else.

`deploy-dev` is written by the workflow. Don't commit to it.
