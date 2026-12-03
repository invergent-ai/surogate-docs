---
title: Rules and calendars
sidebar:
  label: Rules and calendars
---

The **Rules** page is where you keep the project's decision tables, scorecards and calendars. Its subtitle reads "Decision tables, scorecards and calendars, with their versions." Every case type in the project shares them: a [rule node](/keel/builder/flow-nodes/#rules) runs a rule, and a case type picks its calendar from here.

Like everything else, you change rules and calendars in a [draft](/keel/builder/drafts/). The page has its own draft bar. With no draft open, your first change offers a new draft titled `Change rules`. In a draft, editors and owners also see **Dry run** and **Review and publish**.

## The lists

- **Decision tables and scorecards**: each rule by name, with its latest version, such as `v3`, or **New** for one not published yet.
- **Calendars**: each calendar by key, with its version.

Pick one to open it. Editors and owners add one with **New rule** or **New calendar**, the **+** beside each list.

A note above the lists says: "A rule has no model in it: the same inputs always give the same answer, and the case's history records which version decided."

![The Rules page: the lists of decision tables and calendars, and the rule Debt service and loan to value open, with its Versions, Hit policy and Outputs.](../../../../assets/screenshots/keel-builder-rules.png)

## Decision tables and scorecards

**New rule** asks for the rule's key and its **Kind**: **Decision table** or **Scorecard**. You can't change the kind later: "It is made in the draft, as a decision table or a scorecard, which it stays."

In a draft, a rule shows its **Name**, its **Versions**, when its next version **Takes effect**, its table or scorecard, and its **Tests**. With no draft open, you see its **Versions** and, under them, the latest one open to read.

The [designer agent](/keel/builder/designer-agent/) can create and change rules in a draft for you, conditions and tests included.

### Decision tables

A decision table checks conditions on the case's fields and gives back result values. For example, it can flag a loan request as over the desk's limit when the amount is above 50,000.

- **Hit policy**: **First match** takes the first row whose condition holds. **Exactly one match** expects a single row to match, and treats more than one as an error.
- **Outputs**: the results the table gives, each with its **Input**: **Text**, **Number** or **Yes or no**. Type an **Output name** and press **Add output** to add one. An output gets written once a row or the default gives it a value.
- **Rows**: each row has a **When** condition and a value for each output. **Add row** adds one, and you can move rows up and down.
- **Default**: **No default**, or **A value per output** to use when no row matches. If there is no default and no row matches, the rule gives no answer and the case cannot get past the node.

A **When** condition compares a case field by name with a value, such as `amount > 50000.0`.

The rule node then copies outputs into fields, for example the output `over_limit` into the field **Over the desk's limit**.

### Scorecards

A scorecard adds up points across several characteristics, such as income and existing debt.

- **Points**: **Base points** is the score to start from, and **Most reasons** is how many reason codes to give back.
- **Characteristics**: each has a **Name** and a set of bins. Each bin has a **When** condition, **Points** and a **Reason code**, and the first bin whose condition holds gives its points. Use **Add characteristic** and **Add bin** to add them.

A scorecard gives two results. `score` is the total. `reasons` holds the reason codes of the characteristics that lost the most points compared with their best bin, up to **Most reasons** of them. Every characteristic needs a bin that holds, or the rule gives no answer.

### Tests

A test feeds the rule some field values and says what it must answer. **Add test** adds one, and the cross beside a test removes it. With none, the section says "It has no tests yet."

- **Data**: the field values to try. Write each field's name in double quotes, then a colon, then its value. Separate the pairs with commas and wrap them all in curly braces. Text and decimals go in double quotes; whole numbers and `true` or `false` do not. For example, `{"amount": "250000.00"}`.
- **Expect**: the whole answer the rule must give, each output by name, in the same form, such as `{"over_limit": true}`. The test fails if the rule answers anything else.

Every dry run runs the tests. Afterwards the section either says "None of its tests failed in the last dry run." or lists each failure, with Keel's message, under **Failed in the last dry run**. The dry run also lists a failed test under **Failing scenarios**.

### When a version takes effect

Each publish that changes a rule gives it a new version. Under **Takes effect**, choose when it starts to apply:

- **When published**: from the moment you publish.
- **At a date and time**: from a later time, in your time zone. Handy for a new interest rate that starts on the first of the month.

The time must be after the publish, and no two versions of a rule can share one. A case type that uses a rule needs a version of it in force when the case type is published.

A case uses whichever version is in effect when it reaches the rule node. If its case type [pins the rule](/keel/builder/case-type-settings/#pinned-rules), the case keeps the version that was in effect when it started.

The **Versions** section lists each published version, with its name and the time it takes effect or took effect. Pick one to read it.

## Calendars

A calendar sets your working week, so service levels and waits can count business time only. **New calendar** creates one: "It is made in the draft, in your time zone, working Monday to Friday, 09:00 to 17:00."

| Section | What it holds |
|---|---|
| **Time zone** | **Find a time zone**, such as Bucharest. |
| **Working days** | The days that count, Monday to Sunday. A calendar needs at least one. |
| **Hours** | **Day starts** and **Day ends**. The day must end after it starts. |
| **Holidays** | Days that do not count. Add one with **Holiday** and **Add holiday**; the cross on a holiday removes it. |

![The calendar bank-hours: time zone Europe/Bucharest, working days Monday to Friday, hours 09:00 to 17:00, and its holidays.](../../../../assets/screenshots/keel-builder-rules-calendar.png)

To use a calendar, pick it on a case type's [Settings tab](/keel/builder/case-type-settings/#case-type).
