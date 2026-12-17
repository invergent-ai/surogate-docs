---
title: Keel
description: Connect the portal to Surogate Keel, and show each person their open work there.
---

Surogate Keel runs your institution's cases and processes. Once you connect it, the portal shows each signed-in person the work waiting for them in Keel, with a link to each item.

## What people see

On a page of the portal, a signed-in person sees the work Keel holds for them, and a supervisor of the Keel project sees the project's headline figures. Each item links to Keel's business app. Visitors are asked to sign in. The sections below explain who sees what, and what happens when Keel doesn't answer.

## Connect Keel

To connect Keel, the portal needs to know:

- Keel's API address. Inside the same cluster, its service address works too.
- The id of the Keel project whose work the portal shows.
- Keel's business app, where each item's link goes.
- How long the portal waits for Keel: 1,000 to 10,000 ms, or 3,000 if you set nothing.

Set these under **Integrations → Keel** in the console: see [Integrations](/portal/console/integrations/#keel). Developers: see [Developer: Keel](/portal/developer/keel/#connect-keel-in-keelyaml).

Keel also has to trust the portal. Keel's administrator adds the portal's **issuer** (shown on the Keel page under **What it needs from the portal**), together with the project, to Keel's trusted portals. Keel then finds each person among its staff by email, so the email a person has in the portal must match the one they have in Keel.

## Workflows in the console

The console can open Keel's builder in its own **Workflows** section, with the same sign-in, people and roles. There you can also say who works in Keel, and who may change and start each workflow. See [Workflows](/portal/console/workflows/).

## My work

My work is a widget you place on a page. On [Pages](/portal/console/pages/#the-portals-widgets), add **My work** with **Add a widget…**, then set **Tasks shown** in its row. Until the portal is connected to Keel, the widget is listed as **needs Keel** and can't be added. Developers: see [Developer: Keel](/portal/developer/keel/#my-work-on-a-page).

A signed-in person sees their open work: each case step or process task waiting on them, with its number, the step, its due time, and whether it is on track, past its goal or late. **Tasks shown** sets how many items the widget lists: 1 to 50, or 10 if you set nothing. Each item opens in Keel's business app, which asks the person to sign in there if they haven't yet.

- **Visitors** are asked to sign in.
- **Someone Keel doesn't know as staff** is told they don't work in Keel.
- **When Keel does not answer**, the rest of the page shows as usual, and the widget says the work can't be read right now.
- **An administrator seeing the portal as someone else** doesn't see that person's work.

A page with this widget is built for each person, and never cached and shown to someone else. The portal checks the widget when the site's configuration is published: on a portal with no Keel connected, it is refused.

## The overview

The Keel overview is another widget for a page, such as a dashboard for the people who supervise the project. On [Pages](/portal/console/pages/#the-portals-widgets), add **Work overview** with **Add a widget…**, then set **Days looked back** in its row. Like **My work**, it needs Keel. Developers: see [Developer: Keel](/portal/developer/keel/#the-overview-on-a-page).

A supervisor of the Keel project sees its headline figures over the number of days set in **Days looked back** (1 to 92, or 30 if you set nothing):

- the open cases, and in how many case types;
- the cases decided, compared with the same number of days before;
- the median time from a case's start to its decision, compared with before;
- the cases past their deadline;
- of the open cases, how many are on time, how many are due within a day, and how many have no deadline.

A link opens Keel's own overview for the same days, with more detail: by case type, where cases are waiting, and what needs attention.

- **Only supervisors** see the figures. Other staff on the project are told the overview is for supervisors. Someone Keel doesn't know as staff is told they don't work in Keel. Visitors are asked to sign in.
- **When Keel does not answer**, the rest of the page shows as usual, and the widget says the overview can't be read right now. My work isn't held up by it.
- **The figures are a minute old at most.** The portal asks Keel again a minute after it last asked for that person, so someone who stops being a supervisor may still see the figures for up to that minute.
- **On a dashboard**, the site places the widget. People can move it or remove it from their own dashboard, but can't add it from the dashboard's list of widgets on offer.

A page with this widget is never cached. On a portal with no Keel connected, the widget is refused.

## Start cases from the portal

Forms, jobs and endpoints can start a Keel case or process, or tell Keel something, with four [actions](/portal/sites/actions/):

- **Start a case** of a Keel case type.
- **Start a process.**
- **Send a message:** it goes to the processes waiting for it with a given key.
- **Send a signal:** it goes to every process waiting for it.

You name a case type or a process by the key Keel gives it, without spaces. You name a message or signal the way the process waits for it, and a message also carries the key it waits with. You'll find these actions under **Calls** in **Add an action** in any action list. A public form doesn't offer messages or signals, since anyone could send them. Developers: see [Developer: Keel](/portal/developer/keel/#start-a-case-from-a-form).

The portal keeps Keel's answer: the case's or process's id and number, how many processes a message reached, or how many processes a signal is on its way to.

- **Keel's key:** the people who send a form are rarely Keel staff, so these actions use Keel's key for the project. Add it as a secret [connector](/portal/sites/connectors/), set its value under **Connectors**, and name that connector in the site's configuration as Keel's key. No other action may use it. The key belongs to the Keel the configuration names, so if you change Keel's API address or project, set the key again. See [Developer: Keel](/portal/developer/keel/#connect-keel-in-keelyaml).
- **Once each:** if a job runs again for the same event, nothing is started twice in Keel. Keel answers with what it did the first time, even if values in the run have changed since. The portal tells calls apart by the action's place in the list and how many times it has run there. In a loop over a list that may change between runs, have the action name the item (for example, by the item's id) so calls can be told apart. A person who sends a form again makes a new submission, and so a new case.
- **When Keel refuses:** the action fails with Keel's reason, such as an unknown case type, and the list's error handling picks it up. A form whose Keel call fails keeps its submission, without a case. A call that took too long may still have gone through, so check Keel before sending again. A message that no process is waiting for reaches nothing, and the run carries on.
- **Forms anyone may send** can start cases, but they never signal Keel or send it messages, and neither do the endpoints and flows they call, because those would move processes other people started. Runs without a signed-in person can call Keel at most 200 times an hour.
- **Where:** in a form, job or endpoint that may change records. Never in a GET endpoint or one anyone may call. A run can use at most 10 of these actions.

## When something happens in Keel

A [job](/portal/sites/jobs/) can run every time something happens in the Keel project: a case is opened, enters a stage, is closed or reopened, or a process starts, ends or is cancelled. For example, a job can email the person who made a request when their case closes. For that, the form that started the case saves the case id in a record of a [data model](/portal/sites/data-models/) whose case id field can be filtered on, so the job can find the record. Build the job on the [Jobs](/portal/sites/jobs/) page, with **When** set to a Keel event. Keel's service key is set under **Integrations → Keel**. Developers: see [Developer: Keel](/portal/developer/keel/#a-job-that-mails-the-person-when-a-case-closes).

| Event | When | What the run also reads |
|---|---|---|
| A case opened | A case starts | its stage |
| A case entered a stage | A case enters a stage | its stage |
| A case closed | A case closes | its resolution |
| A case reopened | A closed case opens again | |
| A process started | A process starts | |
| A process ended | A process ends | its status: completed, terminated or failed |
| A process cancelled | A process is cancelled | |

The names the configuration gives these events are in [Developer: Keel](/portal/developer/keel/#keels-events-in-a-job).

- **What the run reads:** the event, which case or process it is about (its id, number, type and version), and when it happened. The stage, the resolution and the status are left out when Keel doesn't give them. Keel's events never carry a case's data, so keep what you need in a record, as described above. Events for any one case arrive in order.
- **Which:** a job names one or more events. It can narrow them to certain case types and processes. Otherwise it takes all of them.
- **Keel's key:** the portal reads Keel's events with Keel's key for the project, just as when starting cases. If no Keel key is named in the site's configuration, the job is refused.
- **Once each:** each event runs each job that takes it exactly once, a few seconds after it happens, in the order Keel recorded the events. A job that starts cases of the same kind it runs on would trigger itself again, so the portal refuses a job whose case opened (or process started) event takes a type its own actions start. A loop the portal can't see, through an endpoint the job calls or between two jobs, stops on its own. Events of a case or process a job started trigger jobs one step further along a chain, and a chain ends after three steps, just like chains of record changes.
- **When the portal cannot read Keel:** it tries again, waiting longer each time, and loses nothing. **Jobs** in the console shows when Keel's events were last read, or what went wrong. If Keel has already deleted old events the portal hadn't read yet, the portal carries on from that point, and **Jobs** shows when that happened: those events are lost. The same goes if you remove Keel's key and name it again later: the portal carries on from then. Keel keeps events for a month unless set otherwise.
- **Also as events:** each Keel event is also sent to [apps and webhooks](/portal/sites/apps/) as a portal event. A webhook that takes every event gets these too.

## Keep a record in step with its case

A person's record often stands for a Keel case: a request, an application. When the record also holds the case's number, stage and decision, the person can read where the case stands without opening Keel. So can a program that asks for them, such as a [website chat](/work/channels/signed-in-visitors/) that answers "what is the status of my request?"

You build all of it in the console: a model for the records, a form that opens the case and saves it in a record, and two jobs that keep the record's stage up to date. The portal has to be connected to Keel, with Keel's key, as the sections above describe.

### The model

Under **Data**, press **New model**, or **Edit** the model your requests already use. Give it these fields, each with a label in each language. Use these exact ids, because other programs read the fields by name:

| Id | Type | What it holds |
|---|---|---|
| `case_id` | Text | The id of the case in Keel. Tick **Filtered on**, so the jobs below can find the record by it. |
| `case_number` | Text | The case's number, for the person to quote. |
| `case_stage` | Text | The stage the case is in. |
| `case_resolution` | Text | How the case was decided. |
| `case_changed_at` | Date and time | When the stage last changed. |

The **Data** page lists the model with the labels you gave its fields.

![The Data page listing a model of test requests, with its fields: Request number, Case id, Stage, Resolution and Changed at.](../../../../assets/screenshots/portal-data-model-cereri-test.png)

Add your own fields too, such as the person's request. Then, on the model's **Access** tab, put **People signed in** under **Read their own records** and under **Add records**. A record is its sender's own, so people read the ones they sent. Don't hide these five fields from the people who should read them: a field hidden from a role is missing from everything that role reads. See [Data models](/portal/sites/data-models/#who-may-do-what).

### The form

Under **Forms**, press **Build forms**, then **New form**. Add the fields people fill in. Under **Who can use it**, leave **Anyone may send it, signed in or not** unticked, and under **Who may send it** press **Add…** and choose people signed in. The record belongs to whoever sends the form, so it has to be sent signed in. Otherwise nobody owns the record, and nobody can read it back.

On the **Steps** tab, press **Add an action…** twice:

1. **Start a Keel case:** set **Case type** to the key Keel gives it, fill in the data the case starts with, and set **Keep it as** to `started`.
2. **Create a record:** set **Data model** to your model. Under **Values**, set `case_id` to `vars.started.caseId` and `case_number` to `vars.started.number`, and fill in your own fields from what the form collects, such as `form.address`.

Press **Save**. Each submission now opens a case and keeps a record that holds its id and number.

### The jobs

Two jobs copy what Keel says into the record. Under **Jobs**, press **New job**.

**The first job runs when a case enters a stage.**

- **When** tab: set **It runs** to **When Keel tells of a case or process**, and tick **a case entered a stage**. Under **Only for these case types or processes**, write your case type's key, so the job ignores other cases.
- **Settings** tab: give it an id such as `case-stage`, choose the **Site**, and set **Runs as** to the email of a person who may change this model's records, such as an administrator.
- **Actions** tab: press **Add an action…** and add:
  1. **Find records:** **Data model** is your model, **Where** `case_id` is `trigger.id`, and **Keep it as** is `found`.
  2. **For each:** **List** is `vars.found`, and **Name for each item** is `record`. Inside it, add **Change a record:** **Data model** is your model, **Record id** is `vars.record.id`, and under **Values**, `case_stage` is `trigger.stage` and `case_changed_at` is `trigger.at`.

**The second job runs when a case closes.** Make it the same way, with an id such as `case-closed`, and tick **a case closed** in place of the stage event. Under **Values**, set:

- `case_stage` to `"Closed"`;
- `case_resolution` to `has(trigger.resolution) ? trigger.resolution : ""`, which keeps the decision when Keel gives one;
- `case_changed_at` to `trigger.at`.

Press **Save** on both. The portal reads Keel's events every few seconds, so a record follows its case within moments. See [Automation jobs](/portal/sites/jobs/#write-a-job) and [Expressions](/portal/sites/actions/#expressions).

### Check it

1. Send the form, signed in. Open the record under **Data**: it has the case's id and number.
2. In Keel, move the case to another stage. A few seconds later, the record's stage and the time it changed follow.
3. Close the case. The record's stage reads Closed, and the decision appears.

A case that didn't come from this form has no record, so nothing changes for it. If a record doesn't follow its case, look at the job under **Jobs**: it shows its last runs and whether Keel's events are being read.

Developers: see [Developer: Keel](/portal/developer/keel/#a-record-that-keeps-its-cases-stage).
