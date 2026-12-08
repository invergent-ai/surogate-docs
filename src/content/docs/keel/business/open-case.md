---
title: An open case
---

A case's page is where you see everything about one case: where it is, the steps that are yours to work, who holds the others, its files, its data and its history. The case agent sits on the page too, so you can ask it about the case. If your project uses the DMS, the page also lists the case's DMS documents. The page updates itself as the case changes, so you never need to reload it.

You can open a case from the Work page, from the Cases page, or from a link a colleague sends you. Keel records each time someone opens a case.

## The header

- A breadcrumb: **Cases** / the case number.
- The case's title, or its number when the case type gives it no title.
- Under it, the case type and its version, such as `Loan request v3`, the case's summary values, and the day it opened.
- On the right, **Follow**, and a button for each **optional action** you can take now, such as **Ask client for a document**. Pressing one starts the action's step, which then shows like any other step.
- For supervisors, **More actions** with **Move by hand…**. See [Move a case by hand](/keel/business/supervisors/#move-a-case-by-hand).

If a BPMN process started the case, the header also shows **Started by** and the process's instance, such as **P-000001 · Claim settlement**, linked to its page.

Below the header, the **stage bar** shows the case's stages with their dates: the ones done, the current one and the ones ahead. The current stage names the steps open in it. Under the stage bar, the case type's summary values show as figures, such as **Loan amount** and **Term**.

![A closed case, MPA-000003: the header with Follow, the stage bar, two figures, "This case is closed.", the files panel, and the side panel on its Data tab.](../../../../assets/screenshots/keel-business-case.png)

## Follow a case

Follow a case to see its changes in your [Updates](/keel/business/work/#updates). Press **Follow** in the header and it changes to **Following**. Press it again to stop. Keel confirms each way: "You follow *number*. Its changes show in Updates." or "You no longer follow *number*, even when you act on it."

You also start following a case when you act on it: you complete a step, cast a vote, answer an agent's question, move the case, message its agent, or mention someone in a comment. Keel doesn't announce this. The button simply reads **Following** the next time the case changes.

Unfollowing sticks. Once you unfollow a case, acting on it won't follow it again; only **Follow** does. Agents never follow a case. Your own changes don't appear in your Updates. Whether you get an email when a case you follow moves is up to [Your settings](/keel/business/settings/).

## Who cannot rule

When a step that rules on the case opens, and someone who may take it ruled on another case of the same procedure, a yellow notice under the header reads **Cannot rule on** the step: the person **took part in** the other case, linked. For you it reads **You cannot rule on…: you took part in…**. The same line shows on the step in **Work**. You can still take the step; the notice is there so the people who decide know before the step is taken, and the case's history records it. If you may not read the other case, the notice says **another case of the procedure**.

## Your task

The steps that are yours come first, each as a card. The card reads **Your task** and the step's name, or **Your vote** for a vote. It shows the step's service level, and for a vote, how many people have voted so far, such as `2 of 5 voted`.

What's on the card depends on the step.

### A step you hold

The card shows the step's form: the fields the step writes, and the choice of **Outcome** (or whatever label the builders gave it, such as **Decision**).

1. Fill in the fields. If a field is required for an outcome, you must fill it before you submit with that outcome.
2. Choose an outcome.
3. Press **Submit**.

For a vote, choose your vote and press **Submit vote**. You vote once. The step ends as soon as one choice has the votes it needs.

A file field has an upload. The file joins the case's files the moment you add it, and the field holds it. If someone has the file you're replacing open, the upload says "Someone has this file open. Add it again once everyone has closed it." If the field takes only some kinds of file, a file of another kind is refused, and Keel lists what the step takes, such as "The step's file fields take only these file types: .pdf, image/*." A file the step's field does not take is refused when you complete the step too, such as "payslip: the file takes only these types: .pdf, image/*".

If Keel refuses your submission, the reason shows beside the field it concerns, or above the form. See [When Keel refuses](#when-keel-refuses).

You can also ask the [case agent](/keel/business/case-agent/) to fill in your form. Each field it fills is marked "Drafted by the case agent at your request. Nothing is sent until you submit." It only fills fields you haven't changed, and the mark disappears once you edit the field.

### A step an agent drafted for you

Some steps are drafted by an agent and finished by you. While the agent works, the card shows "*Agent* is drafting", with how its run stands and its progress. When it's done, the form opens filled with its draft. Each drafted field is marked "Drafted by *agent*. Nothing is sent until you submit." and the mark disappears once you change the field. Check the draft, change what you need, and submit as usual.

If you also asked the case agent to fill in the form, the newer draft wins for each field. A field you changed stays yours.

If the draft needs work, press **Ask to revise**. Write what you want in **What should change**, and the agent drafts again: "*Agent* drafts the step again with your note. Nothing is sent until you submit." The button appears once the agent has stopped working on its draft. The new draft replaces the old one in the form.

### A step waiting in your queue

The card says "Nobody holds this step yet: it waits in *queue*. Claim it to work on it." Press **Claim**. The step becomes yours and its form appears.

### A step whose agent asked a question

The card says "*Agent* asked a question", and shows the queue the question went to and the agent's progress on the step. **Answer in Work** takes you to the question on the Work page, where you answer it. **Open its session** shows what the agent was doing, on [Watch](/keel/business/watch/).

## Now: steps others hold

Every other open step shows as a **Now** card, with the step's name and its service level. The rest of the card depends on who holds the step:

| Who holds it | What the card shows |
|---|---|
| An agent at work | "*Agent* is working" and how its run stands (**Starting**, **Running**, **Waiting** or **Drafted**); when it started, its goal and deadline; the agent's plan and when it was last active; where its question would go if it needs a person, and whether that includes you. |
| An agent that asked a question | "*Agent* asked a question", and who holds the question. |
| A person, an agent given the step, a queue or a vote | Who holds it, by name, since when; for a vote, how many have voted. An agent holds a step people work when it took it from its queue, or someone delegated or reassigned it. See [Agents in queues and as delegates](/keel/business/agents/#agents-in-queues-and-as-delegates). |
| A system | **Waiting on a system**, and each attempt of its call, with its time and how it went: **Applied**, **Sending**, **The system did not answer in time**, **The system was unavailable**, **Refused by the system** or **The system could not complete this**. |
| A wait | **Waiting on the client**, **Waiting on a third party**, or **Waiting for** the event, and until when. |
| A process | The process's instance, by its number, the process's name and how it stands, such as **P-000003 · KYC check · Running**, linked to its page; until Keel starts it, **Waiting for the process** and the process's key made readable, such as **Waiting for the process Kyc check**. "It could not start: …" says why Keel could not start the process, and "Keel could not take its end: …" why the case could not take how the process or its start ended. See [BPMN processes](/keel/processes/#processes-and-case-types). |

Each card also tells you what comes **Next**: where each outcome leads, who works it there, and whether you're on that step. For example: "Next: Credit committee, 5 members. You are not on that step."

On an agent's step, the card offers two more things:

- **Message the agent**, while the agent is at work and accepts messages. "*Agent* reads it while it works on *step*. It is kept in the case's history as your note." Type your **Message** and press **Send**. If the agent can't take a message right now, Keel says "*Agent* takes no message now."
- **Open its session**, which shows the agent's session on [Watch](/keel/business/watch/).

When a case has no open step, the page says **This case is closed.** or **Nothing waits now.**

## Processes

A case can start [BPMN processes](/keel/processes/) through its process nodes. When it has, the page lists them under **Processes**, below the steps, oldest first. Each row shows the instance number, the process's name and its status (**Running**, **Completed**, **Ended**, **Failed** or **Cancelled**), linked to the instance's page. It also shows the node that started it and when.

If a start failed, the row says so, for example **Kyc check · Not started**, followed by "It could not start: …" and the reason. A case that started no process has no **Processes** section.

## Files and documents

The files panel, under the steps, holds the case's files: the ones its file fields hold and the ones its agents wrote. The four most recently changed files get their own tabs. **All *n* files** lists every file, newest first, with its field, who added it, at which step, and when.

![The files panel on All 6 files: each file with its field, who added it, at which step, and when.](../../../../assets/screenshots/keel-business-case-files.png)

Office documents, such as Word, Excel, PowerPoint and PDF files, open right in the panel, in the web editor. What you can do with them depends on your part in the case:

- While you hold a step of the case, you can edit.
- Otherwise you can comment. The editor says "You can comment", and who holds editing, such as "You can comment · Ana Marin holds editing".
- Some documents open read-only: "You can read this document here."

The panel also shows who else is in the document, as "Here now ·" followed by their names.

You can mention people and agents in a comment. While you hold a step that an agent drafts for you, and the agent is at work on it, the editor offers that agent as someone to mention. The comment reaches the agent, and it answers in the comment's thread. If Keel can't pass the comment on, the panel says "The agent was not told about your comment:" and why, such as "No agent works a step of yours on this case now."

The editor also offers the project's staff, apart from you. When you mention a colleague, they get a **Mention** in their [Needs me](/keel/business/work/#notices-in-needs-me), and an email if their settings ask for one. The notice names you and the document and links to it. It never copies your comment. If Keel can't tell them, the panel says "The people you mentioned were not told about your comment:" and why. There's a limit on how many people you can mention in a minute: "Too many mentions in a minute: wait a moment and comment again."

Other files show their name and size, with **Download**. When documents can't open in the editor, the panel tells you why, such as "Documents open here once a document server is set up. Download the file instead."

## DMS documents

If your project uses the DMS, Surogate's document system, the case's page has a **DMS documents** section under the files panel. It lists the DMS documents linked to the case. Keel keeps no copy of them. It asks the DMS each time, as you, so you only see what the DMS lets you read.

- Documents show newest first. Each one shows its title, its document type if it has one, its status in the DMS (**Draft**, **Validated**, **Approved**, **Published** or **Archived**), its current version and file name, such as `v2 contract.pdf`, and when it was added to the case.
- When the DMS has a page for a document, its title opens that page in a new tab.
- Documents you aren't allowed to open aren't listed. A line counts them instead, such as "2 documents you cannot open."
- **Show more** loads more when there are many.
- With no document linked, the section says "No DMS documents are linked to this case."

The section checks the DMS again each time the case changes.

### Add or remove a document

You can link and unlink documents while the case is open, if you're a supervisor or you have work on the case: a step, a vote or an agent's question you hold, or a step waiting unclaimed in one of your queues. Only then do **Add a document** and **Remove** appear. Everyone else sees the list only.

To link a document:

1. Press **Add a document**. The dialog **Add a DMS document** opens: "Search the DMS by title. It lists the documents you may open there."
2. Type at least two characters of the title. The dialog says "Type at least two characters." until you do, then "Searching…".
3. Each document found shows its title, its folder, its status and its current version. **More results** loads more. When nothing matches, the dialog says "No document matches."
4. Press **Add** beside the document. Keel says **Added.**, or "It was already in this case." if it was already linked. The dialog closes and the document appears in the section.

![The Add a DMS document dialog, empty: "Type at least two characters."](../../../../assets/screenshots/keel-business-dms-picker.png)

To unlink a document, press **Remove** under it. Keel asks "Remove *title* from this case?" and reminds you "The document stays in the DMS." Press **Remove**. The DMS has the last word: if it doesn't allow the change, Keel says "The DMS does not let you do this with this document."

If the case type takes only some document types, the DMS document you add must be one of them. Otherwise Keel links nothing and says what the document is and what the case takes, such as "This document has the type Memo, and the flow takes only these types: Contract, Invoice." A document the DMS gives no type is refused the same way.

### Generate a document from a template

If the DMS keeps a library of templates, **Generate document** sits beside **Add a document** while you can change the case's documents (the same people, on an open case). It makes a letter, a notice or any document from a template and links it to the case.

1. Press **Generate document**. The dialog **Generate a document** lists the templates the DMS lets you use. If the step you work names a template, it is picked already.
2. Pick the **Template**. Its fields appear, with what Keel already knows filled in: the case's own values, and your name or email where the template asks for them. Fields marked * are needed. A number may be written with a comma, as `1500,50`.
3. Tick the formats, **Word (.docx)** and/or **PDF**. Below the button, Keel says what is still missing, such as "Fill in Amount."
4. Press **Generate**. Each document made opens in the DMS's editor from its link, such as **Letter.docx**, so you can change the text. The documents are linked to the case and appear in the section, ready for the approval or signature that follows.

If Keel cannot link a document, because its type is not one the case takes, it says so under the document, such as "Not linked to the case: its type is not one this case type takes." The document is in the DMS all the same, and its link still opens it. If the DMS refuses, Keel shows what it said, such as "The DMS cannot fill the template from this: a field it needs is missing or not of its kind." Pressing **Generate** twice with the same form makes the documents once.

### When the DMS refuses or does not answer

When the section can't list the documents, it tells you why:

| Message | What to do |
|---|---|
| "You are not a member of the DMS's organisation, so it lists no documents for you. Ask an administrator." | Ask an administrator. The section offers nothing to try again. |
| "The DMS did not accept your sign-in." | Press **Try again**. |
| "The DMS did not answer. Try again shortly." | Press **Try again** a little later. |

A search in **Add a DMS document** can also say "The DMS cannot read this search. Use plain words, and close any quote or bracket."

## Case agent, Data, History and Flow

The side panel has four tabs. It sits beside the steps on a wide screen and under them on a phone. The case opens on **Data**.

- **Case agent**: your chat with the project's case agent about this case. It answers from the case's data, files and history, and fills in your form when you ask it to. See [The case agent](/keel/business/case-agent/).

  ![The Case agent tab: "Ask about this case.", and the message box.](../../../../assets/screenshots/keel-business-case-agent.png)

- **Data**: each field with its label and value. Open a field to see every value it has had, who set it (a person, an agent, **Rule**, or **Set by the move to version *n***), when, and at which step or at **Case started**.
- **History**:
  - **Your part in this case** comes first: what you did, latest first, or "You have not worked on this case yet".
  - Then each finished step, latest first: its name and outcome, who did it and when, the rules it applied with their versions, which agent drafted the fields a person submitted (such as "Case agent drafted Amount and Term"), and the **Policies read** by an agent, by policy and page.
  - **Read by builders**: the builders who read the case, with the time, such as `Ana Marin, a builder, read an agent's session on this case`. This part only appears once a builder has read the case. If the reads can't be loaded, it says "Builders' reads could not be loaded." with **Try again**. History shows the latest five; **Full history** lists them all, with **Show more reads**.
  - **Full history with inputs and outputs** opens every transition of the case, a hundred at a time. Each shows the agents that drafted it and the values it recorded: the outcome, the fields written, a vote's choice, an answer, a note and any message to an agent. When a transition reached a process node, it also says "Requested the process" with the process's key in readable form, such as "Requested the process Kyc check", and names the node. The process's end reads, for example, "Process P-000003 ended" or "Process P-000003 failed", with the way the case left by.

  ![The History tab: Your part in this case, then each step done, latest first, with its outcome, who did it and when.](../../../../assets/screenshots/keel-business-case-history.png)

- **Flow**: the current stage's flowchart, with the path the case took traced through it and its open steps marked as current.

  ![The Flow tab of a closed case: the Offer stage, from Start through Issue the offer to Closed: Approved.](../../../../assets/screenshots/keel-business-case-flow.png)

A case that ended before your organisation's audit retention shows an empty **History**, and it cannot be exported: Keel archived its events. A supervisor can read them in the [Audit](/keel/business/audit/#archived-months) by restoring their month.

### Personal data

If a supervisor withheld the right to read personal data from you, each value of a field marked as personal data reads `•••` in the case, its data, its history and an export, and in the lists. A case a supervisor anonymized shows **Anonymized**, and its personal data reads `•••` for everyone. See [Personal data](/keel/business/supervisors/#personal-data).

## When Keel refuses

Keel checks every submission before it accepts it. When it refuses one, the form tells you why:

| Message | Why |
|---|---|
| **Choose an outcome first.** / **Choose your vote first.** | Nothing was chosen. |
| **Some required fields are empty.** | The outcome you chose requires fields you left empty. |
| **A check on this step did not pass.** | One of the step's checks failed. The builders' message for it follows. |
| **This is beyond your authority limit.** | The amount is above your limit in the step's scope, or you have no limit there. Ask a supervisor. |
| **Someone else must finish this step.** | You did an earlier step this one checks (maker-checker). |
| **You have already voted on this step.** | You voted already. |
| **The agent is waiting for an answer to its question.** | The step is paused until its agent's question is answered. |
| **The question was already answered.** | Someone answered it first. |
| **This step is no longer open.** | The case moved on. |
| **You cannot do this on this step.** | The step is not yours, or not in one of your queues. |
| **This case is closed.** | The case closed meanwhile. |
| **Keel could not apply a rule on this step. Ask your supervisor.** | A condition or rule failed on the case's data. |
| **This could not be done.** | Any other refusal. |

The [FAQ](/keel/reference/faq/) explains what to do about each one.
