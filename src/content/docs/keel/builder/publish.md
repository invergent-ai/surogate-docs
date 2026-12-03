---
title: Dry run and publish
---

Keel checks every draft before it goes live, so a broken case type never reaches your staff. A **dry run** runs every check and plays the scenarios without publishing anything. **Review and publish** shows what the draft changes, runs the checks again, and publishes once they pass.

## Dry run

While a draft is open, editors and owners see **Dry run** in the header of the designer, a process's page, the Rules page and the Queues page.

1. Press **Dry run**. Keel Builder saves your changes first, then the panel says **Checking the draft…**. If the draft already had a dry run, the panel shows that one. Press **Run again** for a fresh one.
2. The panel shows how many problems it found and how many scenarios it played, such as `No problems · 3 scenarios played` or `2 problems · 3 scenarios played`.

If nothing is wrong, it says **No problems. Every scenario passed.**

![The Dry run panel open under the header: No problems · 0 scenarios played, and No problems. Every scenario passed.](../../../../assets/screenshots/keel-builder-dry-run.png)

Otherwise it sorts the problems into groups:

| Group | What it means |
|---|---|
| **Warnings** | Something Keel ignores and never runs in a [BPMN process](/keel/processes/), or a process that Keel Builder and an instance's page cannot draw in full, because it has no diagram or only part of one. [Lay it out](/keel/builder/processes/#laying-out-the-diagram) from the process's Diagram tab. A warning never stops the publish. |
| **Main changed** | Something published since the draft started changed the same things. Update the draft from main on the review page. |
| **Unreachable steps** | No path from the stage's start reaches the node. |
| **Outcomes with nothing connected** | An outcome, branch, case event or action leads to a place that does not exist, or a step has no outcome. |
| **Forms that do not cover a decision's inputs** | A decision, rule, system call, check or authority check reads a field that may have no value there, or a rule node's assignment names a result the rule does not give. |
| **Agents lacking a tool a step requires** | A step names an agent, tool, MCP server or knowledge base the project or the agent does not have. |
| **Steps without a raised-hand target** | An agent step's raised hands go to a queue that does not exist. |
| **Failing scenarios** | A scenario, or a rule's own test, did not give what it expects. |
| **Moving running cases** | A mapping of running cases has a problem. |
| **Other problems** | Anything else, such as a condition that cannot be read, or a connection without `https`. |

Each problem shows Keel's message and where it is, such as a step, a form or a scenario. Press the place to jump there (the panel closes). The designer also pins each problem on the board, on the stage, card, outcome or action it belongs to.

Fix them, then press **Run again**. If you have changed the draft since the dry run, the panel says **You changed the draft since this dry run.** If Keel could not run the dry run at all, the panel says why and offers **Try again**.

## Review and publish

Press **Review and publish** in the designer, a process's page, the Rules page or the Queues page. Viewers get **Only the project's editors and owners publish.**

The page is titled **Review and publish**, with the draft's title beneath. Its header has **Publish** and a link back to where you came from, such as **Back to the designer**. Below that are three parts:

![The Review and publish page: the draft New case type: Loan request, its What changes section, and Publish in the header.](../../../../assets/screenshots/keel-builder-review.png)

- **What changes**: each thing the draft changes, compared with what is published, such as **Case type Loan request**, marked **Added**, **Changed** or **Removed**, with its changed lines. A [process](/keel/builder/processes/) is listed by its name, such as **Process Loan review**, without its diagram. If there is nothing to show, it says "This draft changes nothing."
- **Checks**: when the page opens, Keel saves your changes and runs the dry run again. You see the same summary line and groups as in the Dry run panel, and **Run again** runs it once more. The checks also read what each process node and each process's start-a-case task starts, and check a republished case type or process against the versions that start it (see [Checking what starts what](/keel/processes/#check-and-publish)). They also check a process's calls to systems and the agents that work its tasks (see [Checking what a process calls and which agents work it](/keel/processes/#check-and-publish)).
- **Moving running cases**: what the publish would do with running cases, when the draft holds a [mapping](/keel/builder/versions/#moving-running-cases-to-a-new-version).

![The Checks section at the bottom of the review page: No problems · 0 scenarios played, No problems. Every scenario passed., and Run again.](../../../../assets/screenshots/keel-builder-review-checks.png)

**Publish** turns on only when the last check found nothing worse than warnings. It publishes the draft exactly as the checks saw it. If the draft has changed since, Keel refuses and the page says "This draft changed since the checks ran. Run them again."

### Updating from main

If someone published after your draft started, the dry run reports **Main changed**. The review page shows a warning at the top naming what changed: "Main changed since this draft started: …". Press **Update from main** beside it to bring those changes into your draft.

If main and your draft both changed the same thing, Keel Builder warns **Main and this draft changed the same files** and offers **Keep this draft's version**. After the update, the checks run again.

### Publishing

Press **Publish**. The page says **Published *title*.**, with:

- **Open the business app**, which opens the project's Work page in the business app;
- **Back to case types**, or **Back to the process** when you opened **Review and publish** from a process's page;
- **Running cases are moving. Follow them on the Versions tab.**, when the publish moves running cases.

The draft is now closed. Every case type and every [process](/keel/processes/) it changed has a new version, and new cases start on it. Rules, calendars and queues it changed take effect too, although a rule version can wait for its own start date (see [Rules](/keel/builder/rules/#when-a-version-takes-effect)).

If Keel refuses the publish, the page lists the reasons, with any warnings beside the problems. Fix them in the draft and publish again.

## Who can publish

Editors and owners can publish. No second approval is needed, but every publish must pass every check and every scenario first.
