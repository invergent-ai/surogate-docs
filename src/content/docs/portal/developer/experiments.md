---
title: Experiments
description: Experiments in experiments/<id>.yaml, and the placements that are their versions, as the site's configuration writes them.
---

For what experiments do, see [Experiments](/portal/sites/experiments/).

## An experiment's file

```yaml
# experiments/taxes-banner.yaml
name: { ro: Banner taxe, en: Taxes banner }
status: running            # draft (when left out), running or ended
started: 2026-11-16T10:00:00Z
variants:
  - { id: blue, name: { ro: Albastru, en: Blue } }
  - { id: green, name: { ro: Verde, en: Green }, weight: 1 }
goal: { page: { site: main, path: /plata } }   # or goal: { form: contact }
# winner: green            # only when ended
```

- `variants`: 2 to 5 of them. Each `id` is unique, made of lower-case letters, digits and hyphens, up to 31 characters. `weight` is 1 to 100, and 1 if left out. The first variant is the control.
- `started` is set to the portal's time when **Start** is saved in the console. The results count only that run. While the run lasts, the console refuses changes to its variants and weights.
- `winner` is allowed only with `status: ended`, and must be one of the variants.
- You can have up to 20 experiments.

## A placement that is a version

```yaml
regions:
  main:
    - id: banner-blue
      app: portal
      widget: group
      experiment: { id: taxes-banner, variant: blue }
      blocks: [...]
    - id: banner-green
      app: portal
      widget: group
      experiment: { id: taxes-banner, variant: green }
      blocks: [...]
```

## Load checks

- Problems with an experiment are reported as `experiment` with a reason: `name`, `status`, `variants`, `variant`, `weight`, `winner`, `started` or `goal`. While it runs, you can also get `goal_site`, `goal_page`, `goal_form`, `goal_on_page` (the goal page itself carries the experiment), `sites` (its blocks are on more than one site) and `goal_site_other` (the goal page is on a different site from its blocks).
- A placement that names an experiment or variant that doesn't exist: `unknown_experiment`. More than 20 experiments: `too_many_experiments`.
