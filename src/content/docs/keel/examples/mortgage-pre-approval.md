---
title: 'Example: mortgage pre-approval'
sidebar:
  label: Mortgage pre-approval
---

Follow one case type from the builder's board all the way to a closed case. Example Bank pre-approves mortgage loans. People take the application and review it, agents read the payslips and write the offer, a rule checks the loan against the bank's limits, and a committee votes on large loans.

The example packs most of what Keel offers into one case type, so you can see how the parts fit together. Every picture comes from a demo project with made-up names and figures. When you want the details of a part, follow its link to its own page.

## What the case type does

A person at the bank takes a mortgage application: the applicant, the loan amount, the term in years and the documents. Then:

1. An agent, the **Payslip reader**, reads the payslips and works out the applicant's income. If something does not add up, it asks a person.
2. A **rule** checks two limits: the debt service and the loan against the property's value.
3. An underwriter reviews the case. Above 200,000 EUR, an agent drafts a credit memo, the underwriter finishes it, and a credit committee of two people votes.
4. An agent, the **Offer agent**, writes the offer to the client. A declined case gets a decline letter instead.

## The board

In Keel Builder, the case type's **Workflow** tab shows the whole path. The four **primary stages** run left to right: **Intake**, **Assessment**, **Underwriting** and **Offer**. Each stage has a service level, such as **SLA 3 business days**. **Declined** is an **alternate stage**, which a case reaches only when an outcome sends it there.

![The Workflow tab of Mortgage pre-approval: four stages with their steps, and Declined as an alternate stage](../../../../assets/screenshots/keel-builder-workflow.png)

Each card is a step. The icon and the line under the name say who does it.

| Stage | Step | Kind | Done by |
|---|---|---|---|
| Intake | Take the application | Person | The **Intake** queue |
| Intake | File in the DMS | System | Another system, through a connection called `dms` |
| Assessment | Extract the figures | Agent | The **Payslip reader** |
| Assessment | Check affordability | Rule | A decision table, **Debt service and loan to value** |
| Underwriting | Underwriting review | Person | The **Underwriting** queue |
| Underwriting | Committee needed? | Decision | Nobody: Keel picks a branch from the loan amount |
| Underwriting | Prepare the credit memo | Agent with a person | The **Underwriting agent** drafts, a person from the **Underwriting** queue finishes |
| Underwriting | Credit committee | Vote | The **Committee** queue: 2 of 2 votes decide |
| Offer | Issue the offer | Agent | The **Offer agent** |
| Offer | Validate in the DMS and Note in the DMS | System | Another system |
| Declined | Send the decline letter | Agent | The **Offer agent** |

The two **System** steps file the case in a document system, and show how Keel calls another system. If your project has no such system, leave them out.

## The steps, one by one

Press a card and its panel opens on the right, with four tabs: **Who**, **Fields**, **Outcomes** and **Rules**. See [Steps](/keel/builder/steps/) for every setting.

**A person step.** *Take the application* goes to the **Intake** queue, and whoever works that queue claims it. It has one outcome, *Application taken*, which leads to the next step, *File in the DMS*.

![The Outcomes tab of a person step: one outcome, Application taken, leading to the next step](../../../../assets/screenshots/keel-builder-step-person-outcomes.png)

**An agent step.** The **Payslip reader** does *Extract the figures*. **Raised hands go to** names the queue that gets the agent's questions, here **Intake**. The agent never decides what happens next. It returns one of the outcomes the step offers, or it asks a person.

![The Who tab of an agent step: Done by an agent, the Payslip reader, and Raised hands go to Intake](../../../../assets/screenshots/keel-builder-step-agent.png)

**A rule step.** *Check affordability* runs a decision table and writes its two results into two yes-or-no fields, **Loan to value within limit** and **Debt service within limit**. The same inputs always give the same answer, and the case's history records which version of the rule decided.

![The Check affordability step: the rule it runs, the fields it writes, and where the case goes next](../../../../assets/screenshots/keel-builder-step-rule.png)

The decision table lives on the **Rules** page, with its versions.

![The Rules page: the decision table Debt service and loan to value, its hit policy, outputs and rows](../../../../assets/screenshots/keel-builder-rules.png)

**A decision.** *Committee needed?* has a condition on the loan amount. Above 200,000 EUR the case goes to the credit memo. Otherwise it goes to the offer.

![The decision step: a branch for amounts above 200,000 EUR and an Otherwise branch](../../../../assets/screenshots/keel-builder-step-decision.png)

**An agent with a person.** For *Prepare the credit memo*, the **Underwriting agent** writes a draft. A person from the **Underwriting** queue then checks it, changes it if needed and submits it. Use this kind of step when you want an agent's help but a person must stay responsible.

![The Who tab of an agent with a person step: the agent, the queue for raised hands and the queue that finishes the step](../../../../assets/screenshots/keel-builder-step-agent-with-person.png)

**A vote.** The **Committee** queue's members decide *Credit committee*, and it takes two of two votes. Its **Rules** tab adds two safeguards. **Maker-checker** means the voters must be people who did not do *Underwriting review* or *Prepare the credit memo*. **Authority** compares the **Loan amount** with each voter's limit in the scope `committee`.

![The Rules tab of the vote step: maker-checker names the two earlier steps, and the authority check uses the loan amount in the committee scope](../../../../assets/screenshots/keel-builder-step-vote-rules.png)

## The data

The **Data** tab lists the case type's fields. For each one, it shows which steps read it and which step writes it. A step's form is made from the fields it writes, and the **Forms** tab lays out the form a case starts with.

![The Data tab: each field with its type, whether it is required, personal data, who reads it and which step writes it](../../../../assets/screenshots/keel-builder-data.png)

## The people and their limits

Builders define the queues, **Intake**, **Underwriting** and **Committee**, each with a serving order and a priority. A queue only says how work is served. Who works each queue is up to the project's supervisors, on the **Team** page of the business app.

![The Queues page: the queue Committee, its serving order and priority, and the project's supervisors](../../../../assets/screenshots/keel-builder-queues.png)

On **Team**, a supervisor also sets each person's **authority limits**: the most a person may approve in each scope. In this project, the underwriter may approve up to 1,000,000 in the *Underwriting* scope. The two committee members have limits of 300,000 and 200,000 in the *Committee* scope.

![The Team page, Staff tab: each person's queues and authority limits](../../../../assets/screenshots/keel-business-team-staff.png)

See [Queues](/keel/builder/queues/) and [The Team page](/keel/business/supervisors/).

## A case from start to end

The case below is a loan of 240,000 EUR for 25 years. It is above 200,000 EUR, so it goes to the committee.

![The closed case: the stage bar, the loan amount and term, the case's files and its data](../../../../assets/screenshots/keel-business-case.png)

1. **Intake.** A staff member takes the application: the applicant, the amount, the term and the documents. The documents are three payslips, an identity document and a property valuation, and they appear as the case's files.
2. **Assessment.** The Payslip reader reads the payslips and writes the employer, the net monthly income and the existing monthly debt payments. The rule checks the limits and answers yes to both.
3. **Underwriting.** An underwriter reviews the case and writes a note. The amount is above 200,000 EUR, so the Underwriting agent drafts a credit memo as a document, and the underwriter finishes it. Two members of the committee vote, and neither is the underwriter who reviewed the case.
4. **Offer.** The Offer agent writes the offer. Along the way it stops and asks a person to confirm that the committee approved the loan, because the policy requires that for loans above the underwriter's limit. A staff member answers, and the agent finishes.

The case's **History** records each step: who did it, when, and the outcome. It also marks the steps an agent drafted.

![The History tab: the offer issued, the committee's approval, the credit memo, the underwriting review, the figures extracted and the application taken](../../../../assets/screenshots/keel-business-case-history.png)

## When an agent asks

In another case, the Payslip reader found two problems: the name on the payslips was not the applicant's, and a third payslip was missing. It couldn't go on, so it **raised a hand** and asked the **Intake** queue. The question shows up in the work of everyone who can answer it, with the evidence the agent found. The agent waits until a person answers, with no time limit.

![An agent's question in Work: the question, which agent asked, and the case it is about](../../../../assets/screenshots/keel-business-work-done-item.png)

See [Working with agents](/keel/business/agents/).

## What the builder sees afterwards

After a few cases, **Overview** in Keel Builder shows how the case type is doing: how often agents needed a person, who did the steps and which stages are slowest.

![The Overview page of Keel Builder: published case types, running cases, open drafts, steps done by agents and charts](../../../../assets/screenshots/keel-builder-overview.png)

The **Agents** page keeps every session of an agent. A session shows what the agent read, the question it asked and the answer it was given, with its time and cost.

![A finished session of the Offer agent: its question to a person, the answer it was given, its time, its cost and its outcome](../../../../assets/screenshots/keel-builder-session-record.png)

## Build it yourself

1. Create the case type with the fields above, as [the quickstart for builders](/keel/quickstart/) shows.
2. Add the stages and steps on the [Workflow](/keel/builder/workflow/) tab. Give each step its kind in [Steps](/keel/builder/steps/).
3. Make the decision table on the [Rules](/keel/builder/rules/) page.
4. Define the queues on the [Queues](/keel/builder/queues/) page, and the agents in Studio. Pick each agent in its step.
5. Write [scenarios](/keel/builder/scenarios/) for the paths: a small loan, a large loan, a declined loan. Every dry run plays them.
6. [Publish](/keel/builder/publish/), then ask a supervisor to add people to the queues and set their limits.

Or describe the process to [the designer agent](/keel/builder/designer-agent/) and let it draft the first version. You then check it and change what you need in the draft.
