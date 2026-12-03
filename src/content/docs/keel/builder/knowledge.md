---
title: The Knowledge page
sidebar:
  label: Knowledge
---

The **Knowledge** page shows you the project's knowledge bases and how your case types use them: "The knowledge bases this project's case types and agents read. The same ones every agent in Studio uses." A knowledge base holds the policy and reference text agents read while they work a step, such as your lending policy. You make, fill and compile knowledge bases in Studio; see [Knowledge Bases](/work/library/knowledge-bases/). This page is where you see how they're used in case work, and where the policy falls short.

Pick a knowledge base in the list. On the right you see what Studio holds for it, which case types and agents read it, which versions of it were read, and the gaps found in case work.

![The Knowledge page: the Knowledge bases list with Lending policy picked, its header with Open wiki, Sources and Compile, the period, and the Used by, Versions and what read them and Gaps found in case work cards](../../../../assets/screenshots/keel-builder-knowledge.png)

## The list

The list, headed **Knowledge bases**, holds the project's knowledge bases in Studio, by name. After them come any your case types still name that Studio no longer has. Under each name, one line sums up how the case types use it, such as `1 case type · narrowed to some steps · 2 gaps`:

- `Not in Studio`: Studio no longer has this knowledge base, but a case type still names it, or a step read it in the period.
- `Every case type`, `1 case type`, `3 case types`, or `No case type uses it`: how many published case types attach it.
- `narrowed to some steps`: some agent steps of those case types may not read it; see [May use](/keel/builder/steps/#may-use).
- `2 gaps`: the gaps found in case work in the period; see [Gaps found in case work](#gaps-found-in-case-work). Only editors and owners see this count.

The first knowledge base opens by default. If there are none, the list says "This project has no knowledge base yet."

Editors and owners also see a **+** button beside the **Knowledge bases** heading (**New knowledge base**). It opens Studio in a new tab, ready to make a knowledge base.

## The knowledge base

The knowledge base's name heads the detail. Once Studio answers, two lines under it say what Studio holds:

- its sources, its wiki pages and when it was last compiled, such as `1 source · 5 wiki pages · compiled 28 Oct`, or `not compiled yet`;
- the agents it's attached to in Studio, such as `Attached in Studio to Offer agent, Payslip reader and Underwriting agent`, or `Attached to no agent in Studio`. An agent that reads it for reference only is marked `(for reference)`.

Three buttons beside the name open the knowledge base in Studio, in a new tab. Every role sees them:

- **Open wiki** opens its wiki: the pages Studio compiled from the sources.
- **Sources** opens its sources: the files it's compiled from.
- **Compile** opens the knowledge base in Studio, where you can compile it again.

If Studio no longer has the knowledge base, the detail says "Studio no longer has this knowledge base." and shows no buttons. If Studio can't be read, the page says "Studio's details of this knowledge base could not be read." with **Try again**. The rest of the page stays as it is.

## Period

**Period** sits under the header. Choose **Last 7 days**, **Last 30 days** or **Last 90 days**; it opens on 30 days. The period applies to the gap counts in the list, to **Versions and what read them** and to **Gaps found in case work**. **Used by** always shows the published case types as they are now.

The period ends at the moment you open the page or pick a period, so reload to include later work. While a new period loads, the previous answer stays on screen, dimmed. The address keeps the knowledge base and the period, so you can share a link to exactly what you see.

## Used by

The **Used by** card shows which published case types attach the knowledge base, one row each:

- **Attached to**: the case type's name, and under it its version and how many of its steps read the knowledge base, such as `v3 · all 4 steps read it`, `v2 · 2 of 5 steps read it`, `v1 · its 1 step reads it`, or `v1 · no step reads it`.
- **Who reads it**: the agents of the steps that read it, or `No agent`.
- **Open cases**: how many cases are open on the case type, or `None`.

A case type attaches a knowledge base in its settings, under [Knowledge](/keel/builder/case-type-settings/#knowledge), or for a single agent step under [May use](/keel/builder/steps/#may-use). Only agent steps read it. When some steps of those case types don't, a last row says **Excluded from** and how many steps. It names them by case type, as *case type*: *step*, *step*, and says who works them: people, systems, rules, or agents the knowledge base is narrowed out for.

If no case type attaches it, the card says "No case type uses it."

### Attach to a case type

Editors and owners can attach the knowledge base to another case type right from here:

1. Press **Attach to a case type**. The menu lists the case types that don't attach it yet.

   ![The Attach to a case type menu open on the Used by card, listing Loan request and Mortgage pre-approval](../../../../assets/screenshots/keel-builder-knowledge-attach.png)

2. Pick a case type. Its designer opens on the **Settings** tab, with the knowledge base added to its **Knowledge** list. The change goes into the draft open there. If there's no draft, Keel Builder asks you to [start a draft](/keel/builder/drafts/#starting-a-draft) first.
3. Publish the draft. From then on, the case type's agent steps read the knowledge base, except the steps narrowed under **May use**.

The button is hidden from viewers, on a phone, for a knowledge base Studio no longer has, and when every case type already attaches it. If the case types can't be read, the card says "The case types could not be read." with **Try again**.

## Versions and what read them

Each time Studio compiles a knowledge base, it makes a new version of its wiki, and each step records the version it read. So when an agent made a call last month, you can tell which version of the policy it was reading. The card **Versions and what read them · 30 days** (the days follow the period) lists the versions steps read in the period, plus the current one even if no step read it.

Each row shows the version's day and, under it, how many steps read it, such as `14 steps read it`, `1 step read it` or `No step read it`. Studio's latest finished compile has `current` beside its day, such as `28 Oct · current`. A compile that didn't finish shows its status: `Queued`, `Compiling`, `Failed` or `Cancelled`. A version Studio doesn't list reads `A compile Studio does not list`.

When steps read pages without recording a version, a line says so, such as `2 steps read pages whose version was not recorded.` With no version to list, the card says "It has not been compiled yet." The card ends with "Each step records the version it read." If Studio's compiles can't be read, the card says "Studio's compiles could not be read." with **Try again**.

### See cases

Editors and owners see **See cases** on each version that steps read. Press it to open the cases whose steps read that version in the period. They open in a dialog named after the version, such as **Cases that read the version of 28 Oct**.

![The dialog Cases that read the version of 28 Oct: six Mortgage pre-approval cases, each with its number, title, steps and when it read the version](../../../../assets/screenshots/keel-builder-knowledge-cases.png)

The dialog says "Each case shown here is logged on its history, with your name." Each row shows the case's number and title, then its case type, how many of its steps read the version and when the last one did, such as `Mortgage pre-approval · 3 steps · read 2 Nov, 07:29`. A process instance that read it shows with its process's name. The latest read comes first, 25 at a time, and **Show more** adds the next 25. If there are none, the dialog says so, for example "No case read it in the last 30 days." If the cases can't be read, it says "The cases could not be read." with **Try again**.

## Gaps found in case work

The card **Gaps found in case work · 30 days** (the days follow the period) shows you where the policy falls short, based on what actually happened in cases.

### Gaps

A **gap** is a question the policy leaves open. Keel spots one when agents at steps that may read the knowledge base raised a hand for the same reason at least three times in the period, and the policy said nothing about more than half of those questions. The reasons are the same ones you see on the agent's [Hands raised](/keel/builder/agents/#hands-raised) tab.

Editors and owners see the gaps, most asked first. Each shows the reason's name, then a line such as `Policy is silent · agents asked 4 times · answered "valid up to six months" 3 times`. The answers part reads `answers vary` when people answered differently, or `no answers yet`. If someone drafted policy text for the gap, a second line says when and who, such as `Draft added 2 Nov by Radu Marin`. With no gaps, the card says, for example, "No gap found in the last 30 days."

Viewers don't see the gaps, because they come from case work. Instead, the card says "Questions the policy left open show to the project's editors and owners."

### Draft policy text

Found a gap? Let an agent write the missing policy from how people have been answering. For a knowledge base Studio has, each gap offers **Draft policy text** (or **Draft again** when a draft exists), and **Open the draft**, which opens that draft's source in Studio in a new tab.

**Draft policy text** opens a dialog of the same name: "An agent drafts a passage for *knowledge base* from how people answered "*reason*" in the last 30 days. Keel adds it to the knowledge base as a draft source. In Studio, an editor reviews it, marks it ready to build, and builds the knowledge base." The days follow the period. If a draft already exists, the dialog says when and by whom it was added: "Drafting again adds another."

1. Press **Draft the text**. The button reads **Drafting…** while the agent writes, and you can't close the dialog until it answers.
2. The dialog says "Added to *knowledge base* as a draft." and shows the passage.
3. Press **Open the draft in Studio** to review it there, or **Close**.

The draft changes nothing agents read until an editor builds the knowledge base again in Studio. Keel may refuse to draft, and tells you why, for example:

| Message | Why |
|---|---|
| **The policy is not silent on this reason in the period.** | The reason is no longer a gap. |
| **No answer to these questions is grouped yet: there is nothing to draft from.** | People have not answered the questions yet. |
| **A draft for this gap is being written. Try again in a minute.** | Another builder is drafting the same gap. |
| **The passage could not be drafted from these answers.** | The agent would not write from these answers. |

If the drafting agent or Studio can't be reached, the dialog says so; try again shortly. Keel also refuses when the knowledge base is gone from Studio, or when you aren't an editor of its project there.

### Conflicts

Studio can check a knowledge base for statements that contradict each other, such as two files giving different values for the same thing. When it does, the card lists the conflicts Studio found and hasn't resolved yet. Each one names its subject, and under it, what each of the two files says. **Open the conflict** opens it in Studio, in a new tab, where you resolve it.

If Studio doesn't check this knowledge base, the card says "Conflicts are not checked in this knowledge base." With none found, viewers read "Studio found no conflict in this knowledge base." If Studio's conflicts can't be read, the card says "Studio's conflicts could not be read." with **Try again**. Every role sees the conflicts.

## Who sees what

Every member of the project can see the page. Nothing on it changes a knowledge base; you do that in Studio.

| Part | Viewers | Editors and owners |
|---|---|---|
| The list, the header and its buttons, the period, Used by, Versions and what read them, conflicts | Yes | Yes |
| The gap counts in the list | No | Yes |
| **New knowledge base**, **Attach to a case type** | No | Yes |
| **See cases** | No | Yes |
| The gaps, **Draft policy text** | No | Yes |

## When a part cannot be read

Each part of the page loads on its own, so when one fails, the others stay as they are. Every failure comes with **Try again**:

- If Studio's list can't be read, the page says "Studio's knowledge bases could not be read." and shows no list.
- If Keel can't read how the case types use the knowledge bases, the page gives Keel's reason, or "The knowledge bases' use could not be read."
- For the knowledge base you picked, it says "Its use could not be read."
- The gaps say "The gaps could not be read."
