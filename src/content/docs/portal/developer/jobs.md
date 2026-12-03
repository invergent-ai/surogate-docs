---
title: Automation jobs
description: "The file of an automation job: its trigger, the person it runs as, and what each kind of trigger gives the run."
---

This page is the configuration behind [Automation jobs](/portal/sites/jobs/). That page explains what a job does, when it runs, and what administrators see in the console.

## Write a job

Each job is a file `jobs/<id>.yaml` (see [A job's file](#a-jobs-file)).

- `site` is the site the job runs for. The run uses the site's first language.
- `runAs` names the person the job acts as. The job can see and change exactly what that person can. Without it, the job acts as a visitor. If the person no longer exists or can't sign in, the run fails and says so.
- `description` tells people in the console what the job is for.

Runs are kept for 30 days. Only their errors are kept, unless the job has `debug: true`.

## When it runs

`trigger` is one of:

| Trigger | Runs |
|---|---|
| `every: 15m` | every 15 minutes (also `2h`, `1d`; from 5 minutes to 30 days) |
| `daily: "07:30"` | every day at that time |
| `cron: "0 7 * * 1-5"` | at the times the five fields give: minute, hour, day of month, month, day of week (0 is Sunday) |
| `at: 2026-12-01T08:00:00+02:00` | once, at that moment |

`daily` and `cron` follow `timezone`, which defaults to UTC. On the night the clocks go forward, a time that doesn't exist that night is skipped. On the night they go back, a time that happens twice runs only once.

By default, if a run is due while the previous one is still going, it is skipped and the skip is recorded in the job's history. Set `skipIfRunning: false` to make it wait for the previous run to end instead. `misfire` decides what happens to times missed while the portal wasn't running: `once` (the default) runs the job once, and `skip` goes straight to the next time.

## A job's file

In `jobs/<id>.yaml`, here `jobs/new-requests.yaml`:

```yaml
trigger:
  cron: "0 7 * * 1-5"
  timezone: Europe/Bucharest
site: main
runAs: user:clerk@primaria.ro
actions:
  - type: findRecords
    model: requests
    where: { status: '"new"' }
    into: open
  - type: log
    level: info
    message: '"New requests this morning: " + string(size(vars.open))'
onError:
  - type: log
    level: warn
    message: error.message
```

- `trigger`: when it runs (see [When it runs](#when-it-runs)).
- `site`, `runAs` and `description` are described under [Write a job](#write-a-job).
- `actions`: the action list the job runs.
- `onError`: what runs if the list fails.

## When records change

A job can also start when a [data model's](/portal/sites/data-models/) records are created, updated or deleted (see [A job that runs when records change](#a-job-that-runs-when-records-change)). Each change runs the job once, oldest first. The run reads the change as `trigger`:

| | |
|---|---|
| `trigger.op` | `created`, `updated` or `deleted` |
| `trigger.id` | the record's id |
| `trigger.before` | the record before the change (`null` when it was created) |
| `trigger.after` | the record after it (`null` when it was deleted) |
| `trigger.at` | when the change was made |

`before` and `after` hold only what the job's person can see of that model. If they can see only their own records, another person's record shows as `null` there, and only its id is given.

## A job that runs when records change

```yaml
trigger:
  record:
    model: requests
    on: [created, updated]
site: main
runAs: user:clerk@primaria.ro
actions:
  - type: log
    level: info
    message: '"Request " + string(trigger.op) + ": " + string(trigger.after.subject)'
```

- `record.model`: the data model. `record.on`: `created`, `updated` or `deleted`.

## When people come and go

A job can start when a person is created, changed or signs in (see [A job that runs when people come and go](#a-job-that-runs-when-people-come-and-go)). `on` lists any of `created`, `updated` and `signed_in`. The job runs once each time, however it happened: in the console, through SCIM, through a sign-in with a provider or a directory, or through a directory's sync.

The run reads `trigger.event`, `trigger.id` (the person's id) and `trigger.at`. `trigger.user` holds the person's name and email as they are when the run starts, but only when the job runs as an administrator. Otherwise, or once the person is gone, it is `null`.

## A job that runs when people come and go

```yaml
trigger:
  user:
    on: [created]
site: main
runAs: user:admin@primaria.ro
actions:
  - type: email
    to: trigger.user.email
    subject: '"Bun venit pe portal"'
    text: '"Bună, " + trigger.user.name + "!"'
```

- `user.on`: `created`, `updated` and `signed_in`.

## When the portal starts, fails or is asked for

A job can start when the portal's configuration starts, when a run fails, or when a page is requested (see [A job that runs when a run fails](#a-job-that-runs-when-a-run-fails)):

- **`started`:** with `when` left out or set to `configuration`, the job runs once each time a new configuration is published or rolled back, and when the job first appears. The run reads `trigger.revision`. With `instance`, it runs once for each portal server that starts, after the server begins serving (at most once a minute per server and job). The run reads `trigger.reason` (`configuration` or `instance`), `trigger.instance` (the server's name), `trigger.revision` and `trigger.previousStopClean` (`true`, `false`, or `null` the first time).
- **`stopped`:** when a portal server is told to stop, it runs the job on itself before it goes. All stop jobs share 20 seconds. The run reads `trigger.instance`, `trigger.startedAt` and `trigger.reason` (`shutdown`). A job that is cut short appears in the history as "Interrupted at shutdown". If a server stops without being told to, the next server to start notes it in its history. This trigger needs a grace period of at least 30 seconds between the stop signal and the forced end.
- **`error`:** a form, endpoint or job ended in failure. `sources` says which of the three to watch, and all three by default. The run reads `trigger.source.kind`, `trigger.source.id`, `trigger.runId`, `trigger.reason` and `trigger.message`. The message holds the run's own words only for a job that runs as an administrator, because those words may include what people sent. Other jobs get only the words the portal shows to anyone, or `null`.
- **`requestEnd`:** the same requests as `request`, after the answer has gone out. The run also reads `trigger.status` and `trigger.durationMs`, and a request the person gave up on has status `499`. With `kinds`, it covers a page, a form sent or an endpoint called, each with `trigger.kind`, `trigger.method`, `trigger.requestId` (the same as at the start) and its own `trigger.path`, `trigger.form` or `trigger.endpoint`. Requests from the portal's own runs are never counted. Their calls to the portal's own addresses carry a mark the portal signs for the run (valid for a quarter of an hour, and sent to no other address), and a visitor who writes that header by hand gains nothing.
- **`request`:** a page of the job's site was requested, at or under one of `paths` (1 to 20). With `kinds`, a form sent or an endpoint called counts too. `/news` matches `/news` and `/news/today`, never `/newsletter`. The run reads `trigger.path` (an article's own address, such as `/news/my-article`), `trigger.locale` and `trigger.userId` (`null` for a visitor).

`paths` goes with the kind `page` of `request` and `requestEnd`, `forms` and `endpoints` go with their own kinds, `when` only with `started`, and `sources` only with `error`.

## A job that runs when a run fails

```yaml
trigger:
  platform:
    on: [error]
    sources: [form, endpoint]
site: main
runAs: user:admin@primaria.ro
actions:
  - type: email
    to: '"it@primaria.ro"'
    subject: '"A run failed"'
    text: 'trigger.source.kind + " " + trigger.source.id + ": " + trigger.message'
```

- `platform.on`: `started`, `stopped`, `error`, `request` or `requestEnd`.
- `platform.when`: with `started`, at least one of `configuration` (a new configuration is published; the default) and `instance` (a portal server starts).
- `platform.kinds`: with `request` and `requestEnd`, any of `page` (the default), `form` and `endpoint`.
- `platform.paths`: with the kind `page`, the paths to watch. Required for that kind.
- `platform.forms` and `platform.endpoints`: with the kinds `form` and `endpoint`, the ids to watch. Every form or endpoint by default.
- `platform.sources`: with `error`, which of `form`, `endpoint` and `job`.

## When mail arrives

A job can start for each message that arrives in a [mailbox](/portal/sites/connectors/#mailboxes) (see [A job that runs when mail arrives](#a-job-that-runs-when-mail-arrives)). The run reads:

- `trigger.from` (`address`, `name`), `trigger.to` and `trigger.cc`;
- `trigger.subject`, `trigger.date` and `trigger.text` (the message's text, at most 64 KB);
- `trigger.attachments`: each file's `filename`, `contentType` and `size` (the files themselves aren't read);
- `trigger.autoSubmitted` and `trigger.listId`, set for automatic replies and mailing lists.

For a message over 5 MB, the run gets only the sender and the subject, with `trigger.tooLarge` true. A message the portal can't read at all runs the job with `trigger.unreadable` true and nothing else, so the mail after it still gets read.

- **Loops:** a job that sends mail to the address it reads will trigger itself again. Skip machine mail with `condition: trigger.autoSubmitted == null`.

## A job that runs when mail arrives

```yaml
trigger:
  mail:
    connector: cereri
site: main
runAs: user:registratura@primaria.ro
actions:
  - type: createRecord
    model: requests
    condition: trigger.autoSubmitted == null
    values:
      subject: trigger.subject
      sender: trigger.from.address
      body: trigger.text
```

- `mail.connector`: the mailbox [connector](/portal/sites/connectors/#mailboxes).
- `condition`: skips machine mail.

## When a text message arrives

A job can start for each text message that arrives at a [text message connector](/portal/sites/connectors/#text-messages-and-slack)'s number. The run reads:

- `trigger.from`, `trigger.to` and `trigger.text` (at most 1,600 characters, with `trigger.tooLong` true if it was cut);
- `trigger.id`, the service's message id, and `trigger.provider` (`twilio` or `clickatell`);
- `trigger.media`, how many pictures or files came with the message;
- `trigger.optOut`, Twilio's keyword when the message opts the sender out or back in.

```yaml
trigger:
  sms:
    connector: texts
site: main
runAs: user:registratura@primaria.ro
actions:
  - type: sendSms
    connector: texts
    to: trigger.from
    text: '"Am primit mesajul dumneavoastră."'
```

- `sms.connector`: the text message [connector](/portal/sites/connectors/#text-messages-and-slack).
- The service posts to `/_portal/hooks/sms/<connector>` on one of the portal's addresses. Twilio's posts are checked by their signature, and Clickatell's by a key in the address, which you make in the console.

## When an app sends an event

A job can start each time an approved app's server publishes one of its events (see [A job that runs when an app sends an event](#a-job-that-runs-when-an-app-sends-an-event)). The run reads `trigger.app`, `trigger.name`, `trigger.payload` (the event's fields) and, if the app named a person, `trigger.personId`.

## A job that runs when an app sends an event

```yaml
trigger:
  event:
    app: shop
    name: order.paid
site: main
runAs: user:registratura@primaria.ro
actions:
  - type: createRecord
    model: payments
    values:
      order: trigger.payload.id
```

- `event.app` and `event.name`: the approved app and the event it sends.

## When something happens in the DMS

A job can run when a document changes in the DMS: `trigger: { dms: { on: [document.state] } }`. See [Documents](/portal/sites/documents/#when-something-happens-in-the-dms) for the events and what the run reads.

## When something happens in Keel

A job can run when a case or process changes in Keel: `trigger: { keel: { on: [case.closed] } }`. See [Keel](/portal/sites/keel/#when-something-happens-in-keel) for the events and what the run reads.

## Send mail

A job can send email with the `email` action, just as forms do.

## What it may do

The actions can read `trigger`, the person as `user`, `site`, `vars` and `values`, and can call [flows](/portal/sites/flows/). In `trigger`, `kind` is `time` or `manual` and `at` is when the run was due. For the triggers above, `kind` is `record`, `user` or `platform`.
