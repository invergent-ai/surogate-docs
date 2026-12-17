---
title: What's new
description: New features in Surogate Keel, the case and process engine, release by release.
sidebar:
  label: What's new
---

Here is what changed in Surogate Keel, newest first. Each change links to the page that explains it.

<!-- releases -->

## December 17, 2026: New guides

- **Link a DMS document from a flow.** The system step that links a document to the case or process that runs, with the connection, the headers and the shipped sample. See [Link a DMS document](/keel/examples/link-a-dms-document/).
- **Links in emails.** What each link in an email opens, and what Work shows when you follow it. See [Open an item from an email](/keel/business/work/#open-an-item-from-an-email) and [The words of each email](/keel/builder/settings/#the-words-of-each-email).
- **The Keel API.** Where the OpenAPI description is, who may call, and how versions and errors work. See [The Keel API](/keel/reference/api/).
- **The Keel licence.** What the AGPL-3.0 lets you do, and what it asks when you change Keel. See [The Keel licence](/keel/reference/license/).

## December 9, 2026: Surogate Keel 0.17.0

- **Romanian and English.** Both apps speak Romanian and English, Romanian by default, and you switch with a button, with no reload. See [Language of the apps](/keel/reference/language/).
- **Sign in with your organisation's account**, in both apps. See [Sign in](/keel/business/sign-in/).
- **Panels, allocation by chance and classified cases.** Limit a case type's cases to a panel, draw cases to panels by chance from an **Allocation** page, plan who is on duty, and give a classified case a clearance level and a special panel. See [Supervisors](/keel/business/supervisors/) and [Case type settings](/keel/builder/case-type-settings/).
- **The Audit page and personal data.** The Audit page lists what happened in the project, and nothing in it can be changed. Personal data can be kept from people who should not read it, a closed case can be anonymized, and a case's data can be kept for a set time. See [Audit](/keel/business/audit/) and [Case type settings](/keel/builder/case-type-settings/).
- **Emails you control.** The project's settings hold which emails Keel sends, in which language, and the words of each one, with notices before a goal or a deadline passes and calendar invitations for a case's dates. See [Settings](/keel/builder/settings/).
- **The organisation chart.** Queues can follow a unit, a person has a manager, and absences have a kind and can come from the HR system. See [Supervisors](/keel/business/supervisors/).
- **Documents.** Generate a document from a template on a case, say which kinds of file a field takes, and let processes file, mark and mail a DMS document. See [Steps](/keel/builder/steps/) and [Processes](/keel/builder/processes/).
- **Rejected cases.** An outcome can count as a rejection, and a case that ends with it wears a red **Rejected** label. See [Steps](/keel/builder/steps/).
- **Processes on a schedule.** Repeating timers, and a process that starts on a schedule. See [Processes](/keel/processes/).
- **Search, export and history.** Search the Cases page by a field's value, export the lists as CSV or Excel files, and read the history of work. See [Cases](/keel/business/cases/) and [Work](/keel/business/work/).

## November 17, 2026: Surogate Keel 0.16.1

### Keel Builder inside Surogate Portal

- **Build workflows from the portal.** If your organisation runs Surogate Portal, its console can open Keel Builder in its **Workflows** section. The portal signs you in and gives you your role. See [Signing in from a portal](/keel/builder/sign-in/#signing-in-from-a-portal) and the portal's [Workflows](/portal/console/workflows/).
- **Clone a process.** Press **Clone** on a process's row to start a new process from an existing one, saved in a draft. See [Clone a process](/keel/builder/processes/#clone-a-process).

## November 5, 2026: Surogate Keel 0.13.0

### A form designer

You can now lay out a step's form in the builder's **Forms** tab, with a live preview. Arrange fields in panels, columns and tabs, add text, and show some fields only when a condition holds. The business app shows the form exactly as you laid it out, and publishing refuses a form that cannot work. See [The Forms tab](/keel/builder/forms/).

## November 3, 2026: Surogate Keel 0.12.6

Covers 0.12.4 to 0.12.6.

- **Send a case file to another system.** A system step can send the file a field holds, as it stands when the call goes out. See [Steps](/keel/builder/steps/).
- **View a document full screen** from an open case.
- **See agents at a glance.** Cards show when an agent is working an item and when it has raised its hand.

## November 2, 2026: Surogate Keel 0.12.0

### The designer agent draws processes

- **Describe it.** Start a new process by describing it, and the [designer agent](/keel/builder/designer-agent/#processes) drafts the drawing. See [Describe it](/keel/builder/processes/#describe-it).
- **Ask the designer on a process's page.** It reads, edits and checks the process in your draft. See [Asking the designer agent](/keel/builder/processes/#asking-the-designer-agent).
- **Lay out the diagram** in one click, even for files brought from another modeller. See [Laying out the diagram](/keel/builder/processes/#laying-out-the-diagram).

### Documents from Surogate DMS

Cases and processes show the DMS documents they hold, and people can add or remove documents from the page. A connection can also act as the person who did the step. See [DMS documents](/keel/business/open-process/#dms-documents), [The acting person](/keel/builder/connections/#the-acting-person) and the [mortgage pre-approval example](/keel/examples/mortgage-pre-approval/).

## November 1, 2026: Surogate Keel 0.11.0

### More of BPMN

- **Do a task for each item**, all at once or one after another. See [Doing a task several times](/keel/processes/#doing-a-task-several-times).
- **Event subprocesses**, started by a timer, a message or an error, which either interrupt or don't. Plus **messages and signals** that processes send and wait for. See [When something goes wrong, or changes](/keel/processes/#when-something-goes-wrong-or-changes).
- **Move running instances to the current version**, from an instance's page or the builder's Versions tab. See [Move to the current version](/keel/business/open-process/#move-to-the-current-version) and [Moving the instances of an older version](/keel/builder/processes/#moving-the-instances-of-an-older-version).

### Figures and an agent for processes

- **Figures** for processes on the Processes page and on a process's **Figures** tab. See [Figures](/keel/processes/#figures).
- **The Process agent tab** answers questions about an instance and drafts into your task's form. It never completes the task for you. See [The Process agent tab](/keel/business/open-process/#the-process-agent-tab).
- **Redesigned apps.** Keel Builder and the business app have a new look.

## October 31, 2026: Surogate Keel 0.10.0

### BPMN processes beside case types

Keel now runs [BPMN processes](/keel/processes/) as well as case types.

- **Draw a process** in the builder's modeller, or [bring a BPMN file](/keel/processes/#bring-a-bpmn-file-from-another-modeller) from another modeller, then check and publish it. See [Processes](/keel/builder/processes/).
- **Tasks for people** land in Keel's queues, with goals and deadlines that escalate. Business rule tasks, inclusive gateways and call activities run too. See [What a process can do](/keel/processes/#what-a-process-can-do).
- **Agents work process tasks**, alone or drafting for a person, and a process can call another system. See [Calling other things](/keel/processes/#calling-other-things).
- **Cases and processes start each other**, and each page links to the other.
- **The business app's Processes page**: find, start, follow, retry and cancel instances. See [Processes](/keel/business/processes/) and [An open process](/keel/business/open-process/).

## October 28, 2026: Surogate Keel 0.9.0

Covers 0.8.0 to 0.9.0.

### Reaching people

- **Email notices**, batched per queue, plus the invitation email. See [Your settings](/keel/business/settings/).
- **Delegate while away.** Set an absence and hand your items to a colleague until you are back. See [Delegate while away](/keel/business/work/#delegate-while-away).
- **Follow cases and see Updates**, and mention colleagues in a case. See [Updates](/keel/business/work/#updates).

### Building

- **Replay an agent on past cases.** Run an agent's step again on past runs and compare. See [Replays](/keel/builder/agents/#replays).
- **Test an agent step** in a draft before you publish. See [Test an agent step](/keel/builder/steps/#test-an-agent-step).
- **Retire a case type** so no new case starts on it. See [Retire a case type](/keel/builder/case-types/#retire-a-case-type).

## October 27, 2026: Surogate Keel 0.7.2

Covers 0.3.0 to 0.7.2.

- **The Agents page.** See how each agent did over a period, read its sessions, and use **Export for audit**. See [The Agents page](/keel/builder/agents/).
- **Why agents raise their hands.** Reasons are grouped on **Hands raised**, and **Propose a rule** has the designer agent draft a rule that answers the question. See [Hands raised](/keel/builder/agents/#hands-raised).
- **The Knowledge page**: what each knowledge base is used for, and where the policy is silent, with suggested policy text. See [Knowledge](/keel/builder/knowledge/).
- **The Overview for supervisors**: figures, where cases wait and what needs attention. See [The Overview](/keel/business/overview/).

## October 25, 2026: Surogate Keel 0.2.1

### Keel Builder and the business app

[Surogate Keel](/keel/) runs business processes as cases. Builders define case types made of stages, steps, decisions and rules, and people and agents work the cases.

- **Keel Builder**, for builders: [case types and drafts](/keel/builder/case-types/), [dry runs and publishing](/keel/builder/publish/), [moving running cases](/keel/builder/versions/) to a new version, [rules and calendars](/keel/builder/rules/) and [queues](/keel/builder/queues/).
- **Keel**, the business app, for staff and supervisors: [the Work page](/keel/business/work/), [cases](/keel/business/cases/), [working with agents](/keel/business/agents/), [Watch](/keel/business/watch/) and [the Team page](/keel/business/supervisors/).
- **Agent steps and system steps.** An agent can work a step, and a system step calls another system's REST API. See [Steps](/keel/builder/steps/).
- A [quickstart](/keel/quickstart/) from an empty project to a worked case.
