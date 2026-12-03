---
title: Versions and moving running cases
sidebar:
  label: Versions
---

Each publish that changes a case type gives it a new version, and a running case stays on the version it started on. The **Versions** tab lists every version and shows what each one changed. From a draft, you can also use it to move open cases from older versions onto the version you are about to publish.

## The list of versions

Each publish that changed the case type is a row, newest first, such as `v3 · 12 Oct 2026 · Elena Ionescu · Change Loan request`. That is the version, the day, who published it and the draft's title. Beside it you see how many cases run on that version: `41 cases running`, or **No cases running**.

Press a row to see what that version changed in the case type. Before the first publish, the tab says **Not published yet.**

![The Versions tab of Mortgage pre-approval: the Moves section with one finished move, then versions v2 and v1, each with No cases running.](../../../../assets/screenshots/keel-builder-versions.png)

## Moving running cases to a new version

Moving is optional. If you don't move them, running cases finish on their own version and only new cases use the new one. Move them when a fix or a new rule should apply to work already in progress.

In a draft, each older version with open cases has a **Move running cases** switch under its row. It moves those cases to the version the draft publishes: the next version if the draft changes the case type, otherwise the current one.

1. Open the draft, then the **Versions** tab.
2. Turn on **Move running cases** under the version whose cases you want to move. This adds a **mapping** to the draft.
3. Fill in the mapping (below).
4. Run a **Dry run**. The **Forecast** shows where the cases would go.
5. Publish. The move starts once the publish is done.

If you turn the switch off, Keel asks **Stop moving cases from v*n*?** and explains "The mapping is removed from the draft." Press **Stop moving** to confirm.

### The mapping

The mapping says where each place in the old version lands in the new one. It has three parts:

- **Stages**: for each old stage, pick **Same stage** if the new version has it, another stage, or **No target**.
- **Steps and actions**: for each old step, wait, join and optional action, pick a node of the same kind in the new version, or **No target**. "A renamed step no case waits at still needs its target, so maker-checker keeps following who did it."
- **Fields**: for each field of the new version, say where its value comes from. Pick **Same field** if the old version has a matching field, **From** to take another old field of the same type, or **A value** to type one in the **Value** box. Write the value the way the field holds it: a number as is, such as `25`, and text in double quotes, such as `"EUR"`. If a field's type changed, the mapping says "The type changed, so the old value cannot be kept." If the new version requires a field the cases lack, it says **Cases need a value for** that field.

A place with no target reads "Cases here stay on v*n*." and its cases stay where they are.

### The forecast

After a dry run, **Forecast** tells you what the publish would do, such as `43 open · up to 41 move · at least 2 stay`. A table lists each place where cases sit in the old version: **Where**, how many **Cases**, where each **Goes to**, and, under **Work**, whether open work is **Carried** to the new node or **Reopened** there.

Before the first dry run, the forecast says **Run the dry run to see where cases go.** After you change the draft, it says **Dry run again to see where cases go now.**

The review page shows the same forecast under **Moving running cases**, as a sentence for each case type, such as "Publishing moves up to 41 of 43 open cases from v3 to v4. At least 2 stay on v3."

## Following a move

After you publish, the confirmation page links to the Versions tab: **Running cases are moving. Follow them on the Versions tab.** Keel moves cases in batches, so the publish itself stays quick.

The tab's **Moves** section lists each move, newest first. You see `v3 to v4 ·` and when it started, **Running** or **Done**, a progress bar of cases handled, and counts such as `39 moved · 2 stayed · 0 remaining`. It updates live while the move runs.

Press **Cases that stayed (*n*)** to list them by number, each with the reason:

| Why | What it means |
|---|---|
| **No target for** *place* | The mapping gives that place no target. |
| **Two of its positions go to one place:** *places* | Two open places of the case map to the same new place. |
| **The new version refuses** *fields* | The case's values do not fit the new version's fields. |
| **It would leave a parallel branch stranded** | After the move, the case would be open with nothing it can do next. |
| **A rule could not be evaluated** | A condition or rule failed on the case's data. |
| **Its flow would loop without end** | The new version would loop with no step or wait. |
| **A version it needs no longer loads** | A definition the case needs cannot be read. |
| **Keel could not move it; it stays on v*n*.** | Anything else. |

## What a moved case shows

Each moved case records the move in its history, naming both versions. Its timers are reset from the new version's service levels. In the case's **Data** tab, any value the mapping set is marked **Set by the move to version *n***.
