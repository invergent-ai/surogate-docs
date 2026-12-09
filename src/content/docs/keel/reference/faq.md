---
title: Keel FAQ
sidebar:
  label: FAQ
---

Got a Keel message you don't understand, or a screen that's emptier than you expected? The answer is probably here.

<!-- faq -->

## Working cases

### Why was my submission refused with "This is beyond your authority limit."?

The step checks authority, so the case's amount must be within your limit in the step's scope. Either your limit there is lower than the amount, or you have no limit in that scope at all. Supervisors set limits on the Team page; see [Authority limits](/keel/business/supervisors/#authority-limits). Votes are checked the same way.

### Why "Someone else must finish this step."?

The step is maker-checker: someone other than whoever did certain earlier steps must finish it, and you did one of those steps. Return the item to its queue, or delegate it.

### Why "A check on this step did not pass."?

One of the step's checks failed on the values you entered. The builders' message for that check follows the sentence and tells you what's wrong. Change the values and submit again.

### Why "Some required fields are empty."?

The outcome you chose requires fields you left empty. Fill them, or choose another outcome.

### Why "The agent is waiting for an answer to its question."?

The step's agent raised a hand, and the step is paused until someone answers its question. Answer it on the Work page, or wait for whoever holds the question.

### Why can I not claim an item?

- Only members of the item's queue can claim it. Ask a supervisor to add you to the queue.
- Nobody claims a vote: every member votes from the case.
- Someone may have taken it first. Keel then says **Someone took it first.**

### Why is an item not in Needs me?

**Needs me** holds only what you hold. Unclaimed work stays in its queue until you claim it, or until **Get next** gives it to you. An escalation is never in anyone's **Needs me**; it shows in the queue it went to. And while an agent's question is open on a step, the question is the item, not the step.

### Why can I not delegate a vote?

Nobody holds a vote. It belongs to every member of its queue, and each member votes for themselves.

### Why can I only comment on a document?

You can edit a case's documents while you hold one of its steps. The rest of the time you can comment, and the panel tells you who holds editing.

### Why does Get next say "Nothing is waiting for you."?

You hold nothing, and your queues have no unclaimed work. If you expected work, check that you're a member of the right queues.

### Why does an agent take no message?

An agent only accepts messages while it's at work on the step with its hand down. It takes none while its question is open, after it has failed, or while a supervisor has it turned off.

## Agents and the case agent

### Why does the Case agent tab say "The project's case agent is not set up yet"?

Either Keel has no case agent for the project yet, or it's switched off. Keel sets one up when an editor or owner opens the project in Keel Builder. Ask one of them to open it, then try again.

### Why did the case agent not fill in my form?

It only fills in your own form, on an open step of the case that you hold, and only when you ask. It fills just the fields that form has, and leaves out any value it isn't sure of. Once you change a field, it's yours, and no draft fills it again. A vote has no fields to fill.

### Why can I not give the case agent a file?

The case agent doesn't accept files: "The case agent takes no files. Add them to the case instead." Add the file through a step's file field, then ask the agent about it.

### Why does the Process agent tab say "The project's process agent is not set up yet"?

The Process agent tab is the project's case agent, shown on an instance's page. Either Keel has none for the project yet, or it's switched off. Ask an editor or owner to open the project in Keel Builder, then try again. See [The Process agent tab](/keel/business/open-process/#the-process-agent-tab).

### Why can I not give the process agent a file?

A process instance holds no files, and the process agent doesn't accept any: "The process agent takes no files."

### Why can I not give an item to an agent?

Keel tells you why: **The agent cannot work this item: the project's case types do not name it, it is switched off, it is one of the project's helpers, only a person may act on the item, or the item has no queue for the agent to return it to.** An agent also never takes an escalation, a step an agent drafts for a person, or a step that opened for people because its agent failed or was turned off. See [Agents in queues and as delegates](/keel/business/agents/#agents-in-queues-and-as-delegates).

### Why is an agent not offered in Delegate, Reassign or Add a member?

Keel only offers agents the project's case types use, and leaves out any a supervisor turned off. The project's helpers, the case agent and the designer agent, are never offered.

### Why does an agent's run have no Watch?

The run is on a work item the agent took from a queue or was handed. Only runs on an agent's own steps open on Watch.

### Why does a comment say "The agent was not told about your comment"?

Keel couldn't pass the comment on to the agent. If it adds "No agent works a step of yours on this case now.", you don't hold a step of the case that an agent is drafting for you right now.

## Access

### Why do I not see the Team page?

Only supervisors see it. If you should be one, ask an owner of the project to appoint you in Keel Builder.

### Why do I not see the Overview?

Only supervisors see it. A link to its address shows "Only the project's supervisors see the overview." If you should be one, ask an owner of the project to appoint you in Keel Builder.

### Why does the app say "You are not on this project's staff"?

Your account can sign in, but nobody has added you to this project's staff yet. Ask a supervisor to add or invite you.

### Why does my set-password link not work?

A set-password link works once, and only until it expires. Ask the person who invited you to invite you again, which sends a new link. If you're already signed in, sign out first.

### Why can someone not be invited?

| Message | Why |
|---|---|
| **More than one account uses this email. Ask an administrator to add the person.** | The email is shared by several accounts. |
| **This person signs in through another sign-in project and cannot be invited here.** | Their account belongs to another sign-in setup. |
| **This project has no organisation to invite people into. Ask an administrator.** | The project's business sign-in is not set up. |
| **This email or name is not accepted.** | The email or the name is not valid. |
| **Invitations cannot reach the runtime now; try again shortly.** | A temporary problem. Try again, or ask your administrator if it lasts. |

### Why can I not remove a supervisor?

The project's owners appoint and demote supervisors, in Keel Builder. Ask an owner to demote them first, then remove them on the Team page.

## Reporting

### Can I read Keel's data from my own reporting database?

Yes. Keel offers eight tables to a PostgreSQL reporting database that you run yourself: the cases, their summaries and stage visits, the work items agents ran, the cases' transitions, the queue members, the staff and the absences. Whoever runs the Keel database sets it up once (PostgreSQL 15 or later, with logical replication switched on), and the reporting database then receives each change as it happens.

What it receives is figures and states, never what people typed. The values of a case's fields, the details of each transition and the answers people gave are not sent, and a case's title and summary arrive with each value of a personal data field shown as `•••`. People's names are not in these tables: they are kept by the Agents runtime, so a report that shows names reads them from there and joins them with the staff and the actors by their ids. See [Personal data](/keel/builder/data/#personal-data).

Ask whoever runs your Keel installation for the exact columns and the steps: they are in Keel's operations guide.

## Figures

### Why does a figure read — or None?

A dash (`—`) means Keel had nothing to measure. For example, a median with no decided case behind it, or a cost when no decided case has an agent cost. **None** means a count of zero. When the previous period has nothing to compare with, a figure shows no "was" line; **Decided** reads `was None`.

### Why does Keel say "The figures took too long to read. Try a shorter period."?

The figures count cases and agent runs over the period, and Keel stops any read that takes too long. Choose a shorter **Period**, such as **Last 7 days**, or press **Try again**. This applies to the [Overview](/keel/business/overview/) and to the [Agents page](/keel/builder/agents/).

### Why do Open cases and Past deadline not change with the period?

They count cases as they stand right now. The Overview's other figures cover the period.

### Why does Needs attention say "Nothing needs attention."?

Nothing crossed the limits. Agents are compared over the period, while waits and queues are counted as of now:

- An agent is listed when its checks failed, or its hands went up, more often than in the period before.
- A wait is listed when several cases past their deadline are waiting on the client or a third party at the same step.
- A queue is listed when many items are waiting for its members with nobody holding them, and the oldest has waited a long time.

Your administrator sets those limits.

## Moving cases

### Why do I not see Move by hand?

Only supervisors move cases by hand, from **More actions** on the case. It's offered on open cases only; a closed case has no **More actions**.

### Why is a step not offered in Move by hand?

**Move to** offers each stage's start, plus the steps, votes and waits of each stage. It leaves out nodes on a parallel path: a case moved onto one would wait at the join for paths no move opens. Decisions, rules, splits and joins are never targets.

### Why was a move refused?

Every move needs a reason. Keel also refuses a move that would leave the case open with nothing to do, and tells you why.

## Building

### Why is Publish turned off?

**Publish** only turns on when the draft's last check found no problems and the draft hasn't changed since. Press **Run again** under **Checks**, fix what it lists, and run it again.

### What does "Main changed" mean?

Someone published another draft after yours started, and it changed some of the same files. Press **Update from main** on the review page. If both drafts changed the same file, choose **Keep this draft's version** or update the draft by hand.

### Why does the draft bar say "Not saved"?

Keel refused your last change, or couldn't take it. The bar gives the reason. Press **Try again**. If the draft was published or discarded in the meantime, press **Open another draft**. Your change stays on screen until it's saved.

### Why can I not change anything?

You're a **Viewer** of the project. Ask an owner to make you an editor in Studio.

### Why can I not discard a draft?

Owners can discard any draft. Editors can discard only the drafts they created.

### Why can I not set a credential?

You set a credential on the published connection. A connection that's new in your draft says **Publish this connection before setting its credential.** If the tab says **Credentials are off in this installation.**, ask your administrator.

### Why is my new agent not in the list?

Agents are made in Studio. Keel Builder reloads the project's agents when you come back to its window (at most once a minute), or when you reload the page.

The project's helpers, the case agent and the designer agent, never appear in the list of a step's agents or of intake agents.

### Why is an agent not on the Agents page?

The page lists the agents named by the current published versions of the project's case types and processes. An agent added in a draft appears once the draft is published. An agent named only to start cases shows with `0 steps in 0 case types`. The project's helpers aren't listed. See [The Agents page](/keel/builder/agents/#the-list).

### Why does the Agents page show no sessions or raised hands?

You're a **Viewer** of the project. The page says "Sessions and raised hands show case content. The project's editors and owners read them." Ask an owner to make you an editor in Studio.

### Why does Export for audit refuse?

Keel refuses a period that holds more than 100,000 runs: "The export holds more than 100,000 runs; choose a shorter period." Choose a shorter **Period** and export again. See [Export for audit](/keel/builder/agents/#export-for-audit).

### Why is there no "Ask the designer agent"?

Editors and owners see it in the designer, in an open draft, and on a process's page, but not at a phone's width. If the designer shows **Published**, open or start a draft first. On a process's page with no draft open, it asks you to start a draft on the current version first. Viewers don't see it.

### Why can I not edit while the designer agent works?

While the designer agent takes its turn, the designer is read-only: "The designer agent is working in this draft. You can edit again when its turn ends." The draft bar, **Dry run** and **Review and publish** stay available.

### Why does the designer agent's panel say "The designer agent is switched off in Studio."?

Someone switched the project's designer agent off in Studio. It works again once it's switched back on there.

### Why do running cases still use the old version?

Running cases stay on the version they started on. To move them, turn on **Move running cases** on the **Versions** tab of a draft, fill in the mapping, and publish. See [Versions](/keel/builder/versions/).

### Why did some cases stay on the old version after a move?

Each case that stayed is listed under **Cases that stayed**, with the reason, such as **No target for** a place the mapping left without a target. Fix the mapping in a new draft and publish again.

### Why can no one work a step?

A person step with neither a queue nor a person opens with nobody to work it. Give the step a queue or a person, and publish. Cases already at that step need a supervisor to move them by hand.

### Why does a form say "This form cannot be drawn yet. The dry run says why."?

Keel can't build the form from the case type as it stands, for example because the form names a field that doesn't exist. Run a dry run to see the problem.

### Why does the designer say "The designer needs a wider screen"?

The designer needs a desktop screen, so open the case type on a computer. Every other page of Keel Builder works on a phone.
