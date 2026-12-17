---
title: Keel
description: The keel.yaml file, the portal's Keel widgets, the actions that start cases, and the jobs that take Keel's events.
---

This is the configuration behind [Keel](/portal/sites/keel/). That page covers what people see of their work in Keel, and what happens when Keel doesn't answer.

## Connect Keel in `keel.yaml`

Put `keel.yaml` at the top of the portal's files:

```yaml
api: https://keel-api.primaria.ro
project: 991bd3e2-3ff7-4352-8d46-bdf087eda408
app: https://keel-app.primaria.ro
```

- `api` is Keel's API. Inside the same cluster you can also use its service address, such as `http://keel-api.keel.svc`.
- `project` is the id of the Keel project whose work the portal shows.
- `app` is Keel's business app, where an item's link takes people.
- `timeoutMs` is how long the portal waits for Keel, from 1,000 to 10,000 ms. Leave it out and you get 3,000.
- `serviceKey` names the secret [connector](/portal/developer/connectors/#a-connectors-file) that holds Keel's key for the project. Add the key as a secret connector, set its value under **Connectors**, and name that connector here as `serviceKey`. No other action can use it. The key is tied to the Keel this file names, so if you change `api` or `project`, set the key again. The portal uses it to [start cases](#the-actions-that-talk-to-keel) and to [read Keel's events](#keels-events-in-a-job).

Keel also has to trust the portal: see [Connect Keel](/portal/sites/keel/#connect-keel).

## My work on a page

In a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: work
      app: portal
      widget: my-work
      preferences: { limit: 10 }
```

- `limit` is how many items the widget shows, from 1 to 50. Leave it out and you get 10.

The portal checks the widget when the files are published. If there is no `keel.yaml`, the widget is refused.

## The overview on a page

In a page's file:

```yaml
regions:
  main:
    - id: overview
      app: portal
      widget: keel-overview
      preferences: { days: 30 }
```

- `days` sets how far back the figures go, from 1 to 92 days. Leave it out and you get 30.

As with My work, the widget is refused if there is no `keel.yaml`.

On a dashboard, the page places the widget in its regions. People can move it or take it off their own dashboard, but they can't add it from the dashboard's list of widgets on offer.

## Start a case from a form

Add the action to a form's actions (`forms/<id>.yaml`, under `actions`), or to a job's or an endpoint's:

```yaml
- type: startCase
  caseType: loan
  data:
    applicant: form.name
    amount: form.amount
  into: started
```

- `caseType` is the key Keel gives the case type, without spaces.
- `data` is what the case starts with. Each value is an expression.
- `into` is where Keel's answer is kept.

## The actions that talk to Keel

A form, a job or an endpoint can start a Keel case or process, or tell Keel something, with four [actions](/portal/sites/actions/):

| Action | What it does | Keys |
|---|---|---|
| `startCase` | Starts a case of a Keel case type | `caseType`, `data`, `once`, `into` |
| `startProcess` | Starts a Keel process | `process`, `data`, `once`, `into` |
| `sendMessage` | Gives a message to the processes waiting for it with a key | `name`, `key`, `payload`, `once`, `into` |
| `sendSignal` | Signals every process waiting for it | `name`, `once`, `into` |

`caseType` and `process` are the keys Keel gives them, without spaces. For a message or a signal, `name` is the name the process waits for. A message's `key` is an expression that gives the key the process waits with.

`into` keeps Keel's answer: the id and number of the case or process, how many processes a message reached, or how many processes a signal is on its way to.

- **Keel's key:** these actions use Keel's key for the project, named as `serviceKey` in `keel.yaml`. No other action can use it. See [Connect Keel in `keel.yaml`](#connect-keel-in-keelyaml).
- **Once each:** the portal tells calls apart by the action's place in the list and how many times it has run there. If you loop over a list that may change between runs, give the action `once`: an expression that names the item, such as `vars.item.id`.
- **When Keel refuses:** the action fails with Keel's reason, such as an unknown case type, and the run's `onError` can read it.

## A job that mails the person when a case closes

First, the form saves the case's id in a record, in its actions (`forms/request.yaml`):

```yaml
- type: startCase
  caseType: permit
  data:
    address: form.address
  into: started
- type: createRecord
  model: requests
  values:
    case_id: vars.started.caseId
    email: user.email
```

The record's data model, `requests`, has `case_id` as a `filterable: true` field so the job can find the record later.

Then a job finds that record when the case closes (`jobs/permit-decided.yaml`):

```yaml
trigger:
  keel:
    on: [case.closed]
    types: [permit]
site: main
runAs: user:registratura@primaria.ro
actions:
  - type: findRecords
    model: requests
    where:
      case_id: trigger.id
    limit: 1
    into: found
  - type: email
    condition: size(vars.found) > 0
    to: vars.found[0].email
    subject: '"Your request " + trigger.number + " has been decided"'
    text: '"The decision: " + (has(trigger.resolution) ? trigger.resolution : "see your account")'
```

- `keel.on` lists the events that start the job, from the table in [Keel's events in a job](#keels-events-in-a-job).
- `keel.types` narrows them to some case types and processes.
- `where: { case_id: trigger.id }` finds the record the form made for this case.

## A record that keeps its case's stage

The console builds this in a few screens: see [Keep a record in step with its case](/portal/sites/keel/#keep-a-record-in-step-with-its-case). As files, the model holds the case's id, number, stage and decision, under these ids (`models/requests.yaml`):

```yaml
name: { ro: Cereri, en: Requests }
title: number
fields:
  number:
    type: text
    label: { ro: Număr, en: Number }
  case_id:
    type: text
    label: { ro: Dosar, en: Case }
    filterable: true
  case_number:
    type: text
    label: { ro: Număr dosar, en: Case number }
  case_stage:
    type: text
    label: { ro: Etapă, en: Stage }
  case_resolution:
    type: text
    label: { ro: Rezoluție, en: Resolution }
  case_changed_at:
    type: datetime
    label: { ro: Schimbat, en: Changed }
permissions:
  view: { own: [signed-in] }
  add: [signed-in]
```

The form saves the case's id and number in its actions, as in the example above, with `case_number: vars.started.number` next to `case_id: vars.started.caseId`. Then one job takes the stage and another the close (`jobs/case-stage.yaml` and `jobs/case-closed.yaml`):

```yaml
trigger:
  keel:
    on: [case.stage_entered]
site: main
runAs: user:registratura@primaria.ro
actions:
  - type: findRecords
    model: requests
    where:
      case_id: trigger.id
    into: found
  - type: each
    list: vars.found
    as: record
    actions:
      - type: updateRecord
        model: requests
        id: vars.record.id
        values:
          case_stage: trigger.stage
          case_changed_at: trigger.at
```

```yaml
trigger:
  keel:
    on: [case.closed]
site: main
runAs: user:registratura@primaria.ro
actions:
  - type: findRecords
    model: requests
    where:
      case_id: trigger.id
    into: found
  - type: each
    list: vars.found
    as: record
    actions:
      - type: updateRecord
        model: requests
        id: vars.record.id
        values:
          case_stage: '"Closed"'
          case_resolution: 'has(trigger.resolution) ? trigger.resolution : ""'
          case_changed_at: trigger.at
```

Add `types: [permit]` under `keel` to take only some case types. A record is found by `case_id` alone, so a case with no record changes nothing.

A service that shows a person their own record, such as a website chat, reads it through [the records API for a service](/portal/developer/data-models/#records-for-a-service), which reads these fields by name.

## Keel's events in a job

A [job](/portal/sites/jobs/) takes Keel's events in its `trigger`:

| Event | When | What the run also reads |
|---|---|---|
| `case.opened` | A case starts | `stage` |
| `case.stage_entered` | A case enters a stage | `stage` |
| `case.closed` | A case closes | `resolution` |
| `case.reopened` | A closed case opens again | |
| `process.started` | A process starts | |
| `process.ended` | A process ends | `status`: `completed`, `terminated` or `failed` |
| `process.cancelled` | A process is cancelled | |

- **What the run reads:** `trigger.event` is the event. `trigger.id`, `trigger.number`, `trigger.type` and `trigger.version` name the case or process, and `trigger.at` is when it happened. `stage`, `resolution` and `status` are missing when Keel gives none, so check with `has(trigger.resolution)`. Keel's events never carry a case's data: keep what you need in a record, as in the example above. `trigger.seq` puts one case's events in order.
- **Which:** `on` names one or more events. `types` narrows them to some case types and processes. Without `types`, you get all of them.
- **Keel's key:** the portal reads Keel's events with Keel's key for the project, the same one it uses to start cases. If `keel.yaml` has no `serviceKey`, the job is refused.
- **Once each:** a job is refused if it listens for `case.opened` (or `process.started`) on a type that its own actions start, since it would set itself off again.
- **Also as events:** each one is also the portal event `portal/keel.<event>`, such as `portal/keel.case.closed`, for [apps and webhooks](/portal/developer/apps/#events). A webhook that takes every event gets these too.

For what happens when the portal can't read Keel, see [When something happens in Keel](/portal/sites/keel/#when-something-happens-in-keel).

## The Workflows section

For what people do in the console, see [Workflows](/portal/console/workflows/). `keel.yaml` can also hold the section's settings:

```yaml
builder: https://keel-builder.example.ro
access:
  view: ["group:Analysts"]
  edit: ["group:Designers"]
  admin: ["role:administrator"]
staff: ["group:Case workers"]
supervisors: ["group:Supervisors"]
queues:
  registratura: ["group:Case workers", "user:anca@primaria.ro"]
flows:
  verificare-fisa-1:
    modify: ["group:Designers"]
    start: ["group:Case workers"]
    see: ["group:Case workers", "group:Supervisors"]
```

- `builder` is Keel's builder: an https origin with no path (http only for this machine).
- `access` says who can open the section, at each level. Each list names at most 50 groups, organizations or people, and never everyone or signed-in. A person gets the highest level they appear in, and administrators have `admin`.
- `staff` and `supervisors` say who works in Keel. Every token the portal signs for Keel then carries `keel_role` (`supervisor`, `staff` or `none`). On each request, Keel makes the person staff or a supervisor, or refuses them. Leave both out and Keel keeps managing its own staff.
- `queues` is keyed by Keel's queue key. Each list names at most 50 groups, organizations or people, and never everyone or signed-in. The token's `keel_queues` carries the keys of the queues the person is in, and Keel puts them in those queues for as long as the portal says so, alongside the people Keel adds itself.
- `flows` is keyed by Keel's workflow key (at most 200). `modify` lists who may change the workflow in the builder, `start` lists who may start it from the portal, and `see` lists who sees its cases or instances. If a workflow has no list for one of these, that action isn't restricted for the workflow.

**Who the person is in Keel.** Keel identifies a portal person by the token's `sub` (the portal's own id for them) together with the issuer. On the first sign-in, Keel finds the runtime user with the email in the token and records the binding (`sub` to user id, one row per user). From then on, `sub` alone says who the person is. The email and name in the token are copies, kept up to date when the portal changes them and used only for display, so changing a person's email in the portal doesn't change who they are in Keel. An email that no runtime user has binds no one (403 `not-staff`). A user already bound to one `sub` of an issuer can't be taken over by another person from that issuer who arrives with the same email. A second portal trusted for the same project binds the same user again, for its own `sub`. Keel checks a bound person against the project's organisation at least once a minute, and refuses anyone who has left it (403 `not-staff`). Queue memberships the portal gives through `keel_queues` are recorded separately from the ones Keel's administrators give, along with the issuer that gave them. That way each portal only removes its own memberships when it stops naming the person.

**Staff the portal makes.** When `keel_role` is `staff` or `supervisor`, the portal adds the person as staff (`added_by` `portal`) and promotes anyone it names as a supervisor. It only demotes supervisors it made itself. When `keel_role` is `none`, the person is refused, and any staff row the portal made is removed along with the queues it gave. Staff rows made by Keel's own people stay. A migration (`0059`) makes a binding unique per issuer and adds the issuer to the record of queue memberships.

**Unbinding.** `GET /api/build/projects/{project}/portal-people` (owners only) lists who is bound: `issuer`, `sub`, `user_id`, `email`, `name`, `bound_at`. `DELETE /api/build/projects/{project}/portal-people/{sub}?issuer=…` (owners only; `issuer` is optional) deletes the binding, the record of the queues that issuer gave, and the staff row a portal made, unless another portal's person is bound to the same user. It answers 204 whether or not the person was bound. The portal calls it, as the administrator who acted, when a person is disabled or erased in the console. A person disabled by a directory sync or SCIM is not unbound by the portal.

**Who sees a workflow.** For anyone below supervisor, the token carries `keel_hidden`: the keys of the workflows whose `see` list doesn't name them. Keel leaves those workflows' cases and instances out of every list, and answers "not found" if someone opens one by its id. This applies in the work app and in the portal's views of Keel's work, which read Keel with the same token. Supervisors are never limited by it, and a person who holds an open step of a case or an instance still sees it. The same filter narrows the queues' lists, their figures and counts, **Get next**, the project's live stream, the updates of followed cases, the case types and processes a person can start, and the cases and calls of a process instance.

**The frame.** The console frames `<builder>/?host=portal` and answers the builder's messages only from its own window, at the builder's origin. It answers `keel-builder:ready` and `keel-builder:refresh` with `keel-builder:session` (`token`, `expiresAt`, `project`, `role`, `person`), written to that origin only, or with `keel-builder:ended` when the person is no longer signed in or no longer has the section. The first token comes from `POST /_portal/api/me/keel/workflows/open` (in the audit log as "Opened the Workflows section"), and later ones from `POST /_portal/api/me/keel/workflows/token`. These tokens last 2 minutes and are only for a person's own browser session: never for a program's token, and never for an administrator viewing the portal as someone else.

**What Keel checks.** The token is the usual `portal-keel+jwt`, with `builder_role` (`viewer`, `editor` or `owner`). For anyone below `admin` it also carries `builder_deny`: the keys of the workflows whose `modify` list doesn't name them. Keel signs the person in to its `/api/build/` routes with that role, in the one project its issuer is bound to, without Studio. For workflows in `builder_deny`, Keel refuses the following with 403 `forbidden`:

- saving, reverting, removing and restoring their files
- retiring and reinstating a case type
- starting a move of a process's instances
- setting and deleting a connection's credentials
- updating, publishing or discarding a draft that changes one of them

A token with `builder_role` can't use any of the business routes (the project's cases, work, lists). It lives in the person's browser and carries none of `keel_role`, `keel_queues` and `keel_hidden`, so Keel answers 403 `forbidden`. None of it is ever sent to ops. With a portal's sign-in, Keel refuses (403 `forbidden`) the designer's delegations, the helpers, a knowledge base's policy text and the creation of a service key. A draft is checked against a directory with no agents or knowledge bases, so a draft that names one is rejected as naming an unknown one.

The builder's own server must name the portal's origin, either in the chart's `console.builder.config.portalOrigins` or in the builder server's list of portal origins. That way it sends `frame-ancestors` for the portal and reads the portal's messages, and the portal's console allows only that origin in a frame. The server sends it only on the page the portal asks for (`?host=portal`). No site can frame any other page of the builder, so a page on a portal's origin can't frame a builder that is signed in with a person's own login. The app itself also refuses to run in a frame no portal asked for. A Pages deployment can't see the query, so it sets `frame-ancestors` for its portals on every page, and the app's own refusal is the remaining safeguard.

**The keys the console offers.** The settings form reads Keel's case types, processes and queues as a viewer, with a token like the builder's, and offers them in a list, so you don't have to type keys by hand. You can still type a key Keel doesn't list yet.

**A workflow cloned.** After a clone, the builder tells the console's frame with `keel-builder:cloned` (`kind`, `from`, `to`), sent to the console's origin only. The console asks the portal to copy `flows.<from>` to `flows.<to>` in `keel.yaml` (`POST /_portal/api/me/keel/workflows/cloned`, for people who may change workflows, audited as `keel.workflow_cloned`). The copy is saved as a new version of the file, with its comments kept. Nothing is copied when there is nothing to copy, or when `<to>` already has rules. The portal also asks Keel, using the person's own token at the lowest role, which case types and processes Keel has published. `<to>` must not be one of them, and the person must be allowed to change `<from>` (403 otherwise). If Keel can't be read, the answer is 503 `keel_unavailable` and nothing is copied. Whatever the builder says it cloned, a person can't copy one workflow's lists onto another workflow that is already published.

**Who starts a workflow.** When **Start a case** or **Start a process** runs for a person whose name isn't on the workflow's `start` list, it fails with `You may not start the workflow "<key>".` A run with no person behind it, such as a public form or an endpoint anyone may call, is also refused when the workflow has a `start` list, because no one on the list is behind it. A job of the portal's own that runs as no one still calls Keel with the project's service key. A job that runs as a person is held to the list just as that person would be. A workflow with no `start` list is open to every run.
