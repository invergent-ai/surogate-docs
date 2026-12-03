---
title: Named values
description: Values worked out once and kept for a while, per portal, site or person, that action lists and flows read by name.
---

A named value is something the portal works out once, keeps for a while, and lets any [action list](/portal/sites/actions/) or [logic flow](/portal/sites/flows/) read by name. Think of a VAT rate, a greeting, or a price list from a flow.

## What people see

A named value has no screen of its own. People see whatever the lists and flows that read it work out. In this example, the fee for a new dwelling's building permit is the surface times the rate per square metre, and the rate is the named value `cotaTaxa`, 8.5. A request for 120 square metres is told its fee, 1020 lei:

![A building permit request after it was sent: "Request CAS-2026 was registered. Estimated fee: 1020 lei." The fee is the surface, 120, times the named value 8.5.](../../../../assets/screenshots/portal-request-sent.png)

Administrators find the portal's named values on the console's [Flows](/portal/console/flows/) page, under **Named values**. Each one shows its expression, who it is kept for and for how long:

![The Flows page: the flow Building permit fee with Run tests, and under Named values "Permit fee rate (lei per m²)", values.cotaTaxa, an expression kept for the whole portal for 3,600 seconds.](../../../../assets/screenshots/portal-values-console.png)

## A value

Every value has a name made of letters, digits and `_`, starting with a lower-case letter. You make and change values in the console, under [Flows](/portal/console/flows/#make-or-change-a-named-value). Developers can also write them in the site's configuration: see [Developer: Named values](/portal/developer/values/#a-value).

A value is one of these:
- An expression.
- A flow's outputs: you give the flow and the inputs it gets. You can also read one of its outputs on its own.
- A web call's answer, meaning what a service sends back.
  - It is a GET through a web [connector](/portal/sites/connectors/).
  - The value is the body of the answer.
  - An answer that is not 2xx makes the value fail.
  - A value kept for the whole portal or for a site cannot use a connector that each person connects themselves.
- A collection's entries: the published entries of a content collection.
  - Each entry comes with its id, its slug and its values.
  - The entries are read before the list runs, and they are as fresh as the time the value is kept for.
  - Only a public collection that visitors may read can be a value, because a value may reach anyone. Each entry's values are shown in the language of the run.

A value never reaches the portal's files. So a value kept for other people must not hold anything that only some people may read.

## How long it is kept

You choose who a value is kept for: the whole portal, each site, each signed-in person, or nobody. You also choose how long, in seconds, from 1 to 86,400. If you don't set it, it is 300.

| Kept for | Its expression may read |
|---|---|
| The whole portal | the language, the time, other values kept for the whole portal |
| Each site | as above, and the site and values kept for a site |
| Each signed-in person | as above, and the person and values kept for a person |
| Nobody: worked out every time | everything above |

Values are also kept separately for each language. A value kept for a site or the whole portal never sees the person, even inside a flow it calls, because what it keeps is the same for everyone. A value cannot read a value kept for fewer people than itself, and values cannot read each other in a circle. The portal refuses both when the site's configuration is saved. A value kept for each signed-in person is never kept for visitors.

Kept values start afresh whenever the site's configuration changes.

In the console, **Kept for** and **For how long** set these. See [Make or change a named value](/portal/console/flows/#make-or-change-a-named-value).

## When a value fails

Before a list runs, the portal works out every value the list can reach, each one after the values it reads. A value that fails is left out, and the run's log says why. Reading that value then counts as the action's error, which the list's error handling can catch.

You can only read a value by writing its name plainly. Any other way of reading it is refused when the site's configuration is saved.
