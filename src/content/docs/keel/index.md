---
title: Surogate Keel
sidebar:
  label: Welcome
---

Surogate Keel runs your business processes as **cases**: a loan request, an insurance claim, a new supplier to approve. Builders define **case types**, which say what stages a case goes through, what steps each stage holds, who does each step, and which rules decide where the case goes next. People and agents then work cases of those types.

Keel decides the path of a case from its case type, its data and the outcomes of its steps. An agent that works a step returns one of the outcomes the step offers, or asks a person. It never chooses what happens next, so the route stays the one you designed.

## Two apps

Keel has two web apps, and each has its own sign-in.

| App | Address | Who uses it | What they do there |
|---|---|---|---|
| **Keel Builder** | https://keel-builder.surogate.ai | Builders: members of the project in Surogate Studio | Design case types, rules and queues in drafts, alone or with the designer agent, check them, publish them. Appoint supervisors, create service keys. |
| **Keel** (the business app) | https://keel-app.surogate.ai | The project's staff and supervisors | Start cases and processes, work the steps and tasks given to them, answer agents' questions, ask the case agent about a case or a process instance, follow cases. Supervisors also manage the team and retry or cancel processes. |

Each app shows only what its users need. The business app never shows a case type's definition, an agent's configuration, skills, knowledge bases, connections or credentials. Keel Builder has no list of cases.

![Keel Builder, the Overview page: published case types, running cases, open drafts and charts of how the work goes](../../../assets/screenshots/keel-builder-overview.png)

![The business app, the Work page: what needs you, your team's queues and the agents at work](../../../assets/screenshots/keel-business-work.png)

## Start here

| You are | Start with |
|---|---|
| A builder who will design case types and processes | [Quickstart for builders](/keel/quickstart/): build and publish a small case type. |
| Staff or a supervisor who works cases | [Quickstart for the business app](/keel/quickstart-business/): sign in, take work, do a step, start a case. |
| A builder who has a BPMN model, or work that is mostly a route | [BPMN processes](/keel/processes/): build a first process, then publish and run it. |
| Someone who wants to see it all working | [Example: mortgage pre-approval](/keel/examples/mortgage-pre-approval/): a case type with people, agents, a rule, a vote and a committee. |
| Someone new to the words | [Concepts](/keel/concepts/) and the [Glossary](/keel/reference/glossary/). |

## Who is who

A Keel project is a Surogate project, and the same project holds both its builders and its staff.

- **Builders** sign in to Keel Builder with their Surogate (Studio) account. Their role in the project, **Owner**, **Editor** or **Viewer**, is the one Studio gives them. See [Members and roles](/work/settings/members/) for how owners add members in Studio.
- **Staff** sign in to the business app with a work account of the project. Only people on the project's staff can get in.
- **Supervisors** are staff with more rights: they run the Team page, set authority limits, turn agents off and on, and move cases by hand. The project's owners appoint the first supervisors in Keel Builder; supervisors then invite the rest of the staff.

If you build case types and also work cases, you need a staff account as well. The two sign-ins are separate.

[Roles and permissions](/keel/reference/roles/) lists what each role can do.

Keel's apps speak Romanian and English: [Language of the apps](/keel/reference/language/) says how the language is chosen and changed. They are built to WCAG 2.1 levels A and AA. The [accessibility statement](/keel/reference/accessibility/) says what was tested and what does not conform yet.

## How the work flows

Here is the life of a case type, from first draft to finished case:

1. A builder creates a case type in a **draft**, adds stages, steps and fields, and runs a **dry run** that checks it.
2. An editor or owner **publishes** the draft. The case type now has a new **version**.
3. Staff, an agent or another system **start cases** of that version.
4. Each step of a case opens as work for whoever performs it: an item in a person's or a queue's work, an agent session, or a call to another system.
5. When a step finishes with an outcome, Keel follows that outcome to the next step, the next stage, or the close of the case.

Running cases stay on the version they started on, unless a builder moves them to a newer one while publishing. See [Versions](/keel/builder/versions/).

## Where to go next

- [Concepts](/keel/concepts/): case types, cases, stages, steps, performers and the rest of the vocabulary.
- [Quickstart for builders](/keel/quickstart/) and [Quickstart for the business app](/keel/quickstart-business/): from an empty project to a worked case.
- [Example: mortgage pre-approval](/keel/examples/mortgage-pre-approval/): one case type that uses most of what Keel offers.
- [Keel Builder](/keel/builder/sign-in/): every screen of the builder app.
- [The business app](/keel/business/sign-in/): the Work page, cases, processes, the Team page and the Overview.
- [The case agent](/keel/business/case-agent/) and [the designer agent](/keel/builder/designer-agent/): the project's two helpers.
- [BPMN processes](/keel/processes/): process files drawn in BPMN 2.0, published and run beside case types.
- [Glossary](/keel/reference/glossary/) and [FAQ](/keel/reference/faq/).
