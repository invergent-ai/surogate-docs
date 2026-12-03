---
title: The Scenarios tab
sidebar:
  label: Scenarios
---

A **scenario** is a saved test for a case type. You describe how a case starts and what happens to it, then say which path it should take and how it should end. Every dry run plays the scenarios of the case types a draft changes, and you can only publish when every scenario passes.

You don't have to write scenarios by hand. The [designer agent](/keel/builder/designer-agent/) writes one for each way a case can end, and fixes them when a dry run finds a problem. Just ask it in the draft: "Write a scenario where the committee declines the loan."

## The list

The left side of the tab lists the case type's scenarios by name. Each shows how it did in the last dry run: **Passed**, **Failed** or **Not run**. Pick one to open it.

![The Scenarios tab of a published case type: five scenarios, each Not run, and the picked one's strip of steps with its Start.](../../../../assets/screenshots/keel-builder-scenarios.png)

In a draft, editors and owners get two buttons beside the **Scenarios** heading:

- **New scenario** (the **+**) asks for a name. "It is made in the draft. How the case starts, the steps played and what must hold come next."
- **Run** (the play button) dry-runs the draft, which plays every scenario, and updates their results. While it runs, the list says **Checking the draft…**. If a scenario has unsaved changes, **Run** waits and tells you to "Save your changes to run them".

With no draft open, the tab shows the published scenarios. You can read them, but not change or run them.

## A scenario

A scenario reads as a strip. It begins with **Start**, then lists each step played, numbered from 0 with its kind and the step's name (for example **0 · Complete a step**), and ends with **Expect**. Press any part of the strip to see its details underneath. In a draft, the **Add** menu before **Expect** adds a step, and the bin beside a step's title deletes it (**Delete step**).

When a scenario fails, Keel's message appears under its name.

![A scenario in a draft: Save and Remove scenario beside its name, the strip with the Add menu before Expect, and the Start details.](../../../../assets/screenshots/keel-builder-scenarios-draft.png)

Your changes stay on screen until you press **Save**, which writes them to the draft. **Discard** drops them. If you try to leave with unsaved changes, Keel Builder asks **Discard your changes?** first.

Once you change a scenario, its last result is marked "This result is of the last saved version." If someone else changes the scenario while you are editing it, you see "This scenario changed while you edited it. Saving replaces that change." Press **Use the latest** to drop your changes and load theirs.

### Typing data

Some boxes, such as a scenario's **Data**, take field values. Write each field's name in double quotes, then a colon, then its value. Separate the pairs with commas and wrap them all in curly braces. Text, decimals, dates and choices go in double quotes. Whole numbers, and `true` or `false` for yes or no, do not. For example: `{"applicant": "Ioana Popescu", "amount": "20000.00", "term_years": 25}`. Leave a box blank for none.

If Keel cannot read what you typed, the box tells you, for example "Write the data as a JSON object." The scenario also says "A JSON box holds text that cannot be read. Fix it to save this scenario." Fix the text, or ask the designer agent to write it for you.

### Start

- **At**: when the case starts, in your time zone.
- **Data**: the values the case starts with, typed as above.
- **Started by**: who starts it. **Kind** is a **Person**, an **Agent** or a **System**, and **Id** names them, such as `loan-officer`. If a step checks authority, **Authority** holds their limits: each scope and its limit, such as `{"lending": "500000"}`. Blank means none.

### Steps

These are the things that happen to the case, in order, counted from 0. Pick a kind from the **Add** menu:

| Kind | What you fill in |
|---|---|
| **Complete a step** | The **Step**, its **Outcome**, its **Output** (the values the step writes, typed as above), its **Sources** (for each value, where an agent found it; blank for none), and who did it (**Done by**; by default, **The step's performer**). |
| **Cast a vote** | The **Step**, the **Choice**, and who voted (**Cast by**). |
| **Raise a hand** | The **Step**, the **Question**, the **Choices** it offers (one per line), the **Evidence** (a list between square brackets; blank for none), and who raised it (**Raised by**). |
| **Answer a hand** | The **Step**, the **Reply**, a **Note**, and who answered (**Answered by**). |
| **Send an event** | The **Event**, its **Payload** (the event's values, typed as above), and who sent it (**Sent by**; by default, **No one**). |
| **Start an action** | The **Action**, and who started it (**Started by**). |
| **Move the case** | Where it goes (**To**), the **Reason**, and who moved it (**Moved by**). |
| **End a process** | The **Process**, a process node that waits; its **Status**: **Completed**, **Ended**, **Failed**, **Cancelled** or **Not started**; the **Error** a failed process ended with, or why its start was refused; and the **Variables** it ended with, typed as above. |
| **Let time pass** | A **Duration**, so timers and service levels can fire. |

You say who did a step the same way as under **Started by**: a **Kind**, an **Id** and any **Authority**.

Every step except **Let time pass** has an **At**: "A time with its offset, or + and a duration after the step before. A minute after it when blank." For example, `+PT1M` is one minute after the step before.

### Expect

This is what must be true once the steps have played:

- **Path**: the nodes the case must pass through, in order. The **Add** menu adds one, and the cross beside each removes it. When empty, it reads **Any path.**
- **Status**: **Any**, **Open** or **Closed**.
- **Resolution**: how the case closed, such as `approved`.
- **Data**: field values the case must hold, typed as above. Fields you leave out are not checked.
- **Rejections**: steps that Keel must refuse, each by its **Step** number and the refusal's **Code**, such as `authority`. **Add rejection** adds one. With none, it reads **None expected.**

## Remove a scenario

Press **Remove scenario**. Keel asks **Remove *name*?** and explains "Its file is deleted from the draft." Press **Remove** to confirm.

## Test one step

Scenarios play a whole case. To try a single agent step on its own, press **Test this step** in the step's panel. It runs the step's agent once on inputs you give, without a case. See [Test an agent step](/keel/builder/steps/#test-an-agent-step).
