---
title: Automation jobs
description: "What the portal does on its own, on a schedule, as a set person: a trigger and a list of actions."
---

An automation job is work the portal does on its own: count the new requests every morning, close what has waited too long, refresh figures every hour.

Each job is a trigger plus a list of [actions](/portal/sites/actions/), run as a set person on a set site.

## In the console

A job doesn't show anything on a page or answer anyone, so what people see is its effect: a record added, an email sent, a line in a log. Administrators see the jobs under **Jobs** in the console. For each job you see its trigger, the person it runs as and their roles, when it runs next, whether it is running now, how many changes it still has to process, and its last runs with their logs:

![The Automation jobs page with New job: the job cerere-inregistrata, which runs when requests are created, and the job cereri-noi, which runs on a schedule, each with the person it runs as, its last runs marked ok with Log, Edit, and Run now for the scheduled one.](../../../../assets/screenshots/portal-jobs-console.png)

**Log** shows what a run wrote:

![The Automation jobs page with the log of a run open under the jobs: "info: Cereri în registru: 4".](../../../../assets/screenshots/portal-jobs-log.png)

Runs are kept for 30 days, with only their errors unless the job is set to debug. **Run now** runs a scheduled job straight away, as its person. However many servers the portal has, it runs a job only once for each scheduled time.

## Write a job

A job runs for one site, and the run uses that site's first language. It acts as a person it names, so the job can see and change whatever that person can. Without a person, the job acts as a visitor. If the person no longer exists or isn't allowed to sign in, the run fails and says so. In the console, a description says what the job is for.

### Make or change a job

Under **Jobs**, **New job** makes one and **Edit** opens one. A job whose file has problems, or that was written by hand in a shape the console can't draw, is listed under **Jobs not running**, with **Edit**. The editor has three tabs:

- **When:** **It runs** chooses the kind of trigger, and the rest of the tab asks for what that kind needs: how often, a time of day and its time zone, a cron, a date and time, a model and which changes, a mailbox, an app and its event, or which events of the portal, Keel or the DMS. For a scheduled job, **Next run** says when the next run is due, and there are two rules: **Skip a run while the last one is still running** (on unless you turn it off) and what happens **After the portal was down**.
- **Settings:** the id (lower-case letters, digits and hyphens, fixed once saved), a description, the **Site**, and **Runs as**, a person's email. If it's empty, the job runs as a visitor. If nobody in the portal has that email yet, the editor tells you, and the job won't run until someone does.
- **Actions:** the actions the job runs, built the same way as a form's [steps](/portal/console/forms/#steps), and under **When it fails** the ones that run instead when an action fails. Expressions read what started the job as `trigger`, and the error as `error` when something fails.

![The job cereri-noi's When tab: It runs on a cron schedule, the cron 0 7 * * 1-5 in the time zone Europe/Bucharest, when it runs next, the rule to skip a run while the last still runs, and what happens after the portal was down.](../../../../assets/screenshots/portal-job-edit.png)

Problems show up at their field as you type, and **Save** waits until they're all fixed. Above the tabs, the editor tells you what it still needs and which tabs have problems. A job set for a date that has already passed is kept: it has run and won't run again. **Remove** stops the job, after asking you to confirm.

Developers can also write jobs in the site's configuration: see [Developer: Automation jobs](/portal/developer/jobs/#write-a-job).

## When it runs

A job runs:

| Trigger | Runs |
|---|---|
| Every so often | every so many minutes, hours or days, from 5 minutes to 30 days, such as every 15 minutes |
| Daily | every day at a time, such as 07:30 |
| On a cron schedule | at the minutes the five fields name: minute, hour, day of month, month, day of week (0 is Sunday) |
| Once | at a set moment |

Daily and cron times follow a time zone, which is UTC unless the job names another. On the night the clocks go forward, a time that doesn't exist that night is skipped. On the night they go back, a time that happens twice runs once.

By default, if a run is due while the job is still running, it is skipped and noted in the job's history. You can instead have the new run wait for the previous one to finish. A job also says what happens to runs missed while the portal was down: by default it runs the job once, or it can skip straight to the next time.

## When records change

A job can also start when a [data model's](/portal/sites/data-models/) records are created, updated or deleted. Each change runs the job once, oldest first. The run knows about the change:

- whether the record was created, updated or deleted;
- the record's id;
- the record before the change (none when it was created) and after it (none when it was deleted);
- when the change was made.

The record before and after only hold what the job's person may see of that model. If they may only see their own records, another person's record is empty there, and only its id is given.

A change made by a job can start jobs again, at most three deep. So a job that changes the record that started it stops there, and the job's history says so. At most 100 changes wait for a job. Past that, new ones aren't run, and the history notes it once a minute. A change that is undone never starts a job. When a deleted record was linked from another record and the link is cleared, that other record's change starts no job.

**Run now** is only for scheduled jobs. A job started by records only runs for a change.

## When people come and go

A job can start when a person is created, changed or signs in. The job says which of the three. It runs once each time, however it happened: in the console, through SCIM, through a sign-in with a provider or a directory, or through a directory's sync.

The run knows what happened, the person's id and when. It gets their name and email as they are when the run starts, but only if the job runs as an administrator. Otherwise, and once the person is gone, it gets neither.

At most 5,000 people wait for a job, which is enough for a directory that brings in many at once. Past that, new ones aren't run, and the history says so.

## When the portal starts or stops, a run fails, or a request begins or ends

A job can start when the portal starts or stops, when a run fails, or at the start or end of a request:

![The job editor's When tab for a job that starts when a request has ended: the events to choose from, Forms sent and Endpoint calls ticked, and the form contact named.](../../../../assets/screenshots/portal-job-trigger-request-end.png)

- **The portal starts:** under **What counts as the portal starting**, tick what counts:
  - **A new configuration is published:** once each time a new configuration is published or rolled back, and when the job first appears. The run knows the revision, and `trigger.reason` is `configuration`.
  - **A server of the portal starts:** once for each server that starts, after it is ready to serve. `trigger.reason` is `instance`, `trigger.instance` is the server's name, and `trigger.previousStopClean` says whether it was last stopped cleanly (`true`), wasn't (`false`), or has never run here before (`null`). A server stuck in a restart loop starts the job at most once a minute, going by the server's own record, which survives a restart. The history notes when it holds more starts back. The job never delays the server.

![The job editor's When tab for a job that starts when the portal starts: the new configuration and the server of the portal starting both ticked.](../../../../assets/screenshots/portal-job-trigger-server.png)

- **A server of the portal stops:** when a server is told to stop, for example when it is updated, resized or stopped by hand, it runs these jobs on itself before it goes. The run knows `trigger.instance`, `trigger.startedAt` and `trigger.reason`, which is `shutdown`. All of a server's stop jobs share 20 seconds. One that isn't done by then is cut short, and its history says "Interrupted at shutdown". The installation must give the server at least 30 seconds between the stop signal and its forced end (the portal's chart does). A server that is killed, runs out of memory or loses its machine runs nothing. In that case, the next server to start notes in each stop job's history that the server stopped unexpectedly (or, if it had started running its stop jobs and was killed partway, that a stop job may have run in part), and `trigger.previousStopClean` is `false` on that server's next start. **Run now** isn't offered for a stop job.
- **A run fails:** a form, endpoint or job ended in failure. The job names which of the three it listens for, or all three when it names none. The run knows which kind and which one, the run's id, the reason and the message. The message is the failed run's own words only for a job that runs as an administrator, because those words may contain what people sent. Other jobs get only the words the portal would show anyone, or nothing.
  - Not reported: a run the portal was too busy to start, failures of a job that itself listens for failures, and an endpoint called by another endpoint (the run that called it is reported instead).
  - A job hears about the same form, endpoint or job at most once a minute.
- **A page is asked for**, and **a request has ended:** the job names **which requests** it listens for: **page views** (a page of the job's site, at or under one of the paths the job names, 1 to 20), **forms sent** (the forms it names, or every form when it names none) and **endpoint calls** (the endpoints it names, or every endpoint when it names none). At least one kind must be chosen, and page views are the default. The first trigger starts the job when the request begins. The second starts it after the answer has been sent, so the job never delays the answer or changes it.
  - Both read `trigger.kind` (`page`, `form` or `endpoint`), `trigger.method`, `trigger.locale`, `trigger.userId` (none for a visitor), `trigger.at`, and `trigger.requestId`, which is the same at the start and the end of one request. A page gives `trigger.path`, a form gives `trigger.form`, and an endpoint gives `trigger.endpoint`.
  - The end also reads `trigger.status`, the HTTP code that was sent (a form refused because of what was filled in gives 422 or 400), and `trigger.durationMs`. A request the person gave up on before the answer arrived is reported with the status 499.
  - Counted: a page opened, a form sent, an endpoint called. Not counted: a page checked again for changes, a preview, files, health checks, the console's own requests, and requests the portal's own runs make to the portal. That way a job calling an endpoint never starts itself.
  - A job hears about at most 60 requests a minute. Past that, they aren't run, and the history notes it once a minute. Requests never wait for the job.

Paths only apply to a job that listens for page views. Forms and endpoints only apply to a job that listens for those. The kinds of run only apply to a job that starts when a run fails. At most 100 events wait for a job. Past that, new ones aren't run, and the history says so.

## When mail arrives

A job can start for each message that arrives in a [mailbox](/portal/sites/connectors/#mailboxes). The run knows:

- who sent the message (address and name), who it was sent to and who was copied;
- its subject, its date and its text (at most 64 KB);
- its attachments: each file's name, type and size (the files themselves aren't read);
- whether it is an automatic reply or comes from a mailing list, and the list's id.

For a message over 5 MB, the run only gets the sender and the subject, and the message is marked too large. A message the portal can't read at all still runs the job, with a mark saying it is unreadable, so the mail after it still gets read.

- **When:** the mailbox is read about once a minute, and up to 20 new messages are taken each time. The job runs once for each.
- **From when:** the first read only marks where the job starts. Mail that was already there never runs the job. The same happens after a change to the job's trigger, the mailbox's server or folder, or its username, and the job's history says so.
- **Failures:** when the mailbox can't be read (a wrong password, a server that doesn't answer, a certificate the portal doesn't trust), **Jobs** shows why, the history notes it once, and the next attempts wait longer, up to an hour.
- **Loops:** a job that sends mail to the address it reads will start itself again. To skip machine mail, act only when the message isn't an automatic reply.

## When a text message arrives

A job can start for each text message that arrives at a [text message connector](/portal/sites/connectors/#text-messages-and-slack)'s number, through Twilio or Clickatell. In the job editor, set **It runs** to **When an SMS arrives**, and pick the connector under **SMS connector**. The run knows:

- who sent it, the number it was sent to, and its text (at most 1,600 characters; a longer one is cut and marked);
- how many pictures or files came with it (their contents aren't kept);
- with Twilio, when the message opts the sender out or back in (STOP, START).

To reply, add a **Send a text message** step addressed to the sender.

- **The service's side:** under **Replies**, the connector's page shows the address to give the service. In Twilio's console, that is the number's "A message comes in" webhook (HTTP POST). In Clickatell's portal, it is the integration's reply callback. Twilio signs what it posts. Clickatell's address contains a key, so guard it like a password, and use **Make a new address** if it may have leaked. A connector that sends from a name receives no replies.
- **Once:** if the service sends the same message again, the job still runs only once.
- **Who sent it:** the sender's number is whatever the service reports. Never treat it as proof of who someone is.
- **Limits:** a connector takes up to 600 messages a minute, and up to 50 in one Clickatell call. Past that, they aren't run. At most 100 messages wait for a job. Past that, new ones aren't run, and the history says so.
- **Changes:** after the connector's provider, sender or account changes, its Clickatell address stops letting messages in. The connector's page makes a new one and tells you.

## When an app sends an event

A job can start each time an approved app's server publishes one of its events. The run knows the app, the event's name, its fields, and the person, if the app named one. Events sent from the browser don't start jobs. At most 100 events wait for a job. Past that, new ones aren't run, and the history says so. Once the app is no longer approved, its events start nothing. If a job calls an app whose answer sends the very event that starts the job again, it stops after three rounds.

## When something happens in the DMS

A job can run when a document changes in the DMS. See [Documents](/portal/sites/documents/#when-something-happens-in-the-dms) for the events and what the run reads.

## When something happens in Keel

A job can run when a case or process changes in Keel. See [Keel](/portal/sites/keel/#when-something-happens-in-keel) for the events and what the run reads.

## Scripts and programs

A job can run a script or a program outside the portal, in the **executor**: a container the installation provides, with no network of its own. See [Developer: The executor](/portal/developer/executor/) for how an installation sets one up. Without an executor, **Run a script** and **Run a program** still appear under **Code** in **Add an action…**, but you can't choose them, and they say why.

Under **Jobs**, **Executor** shows what the executor holds:

![The Executor page: its state Available, its interpreters Python 3 and Bash with their versions, the box Scripts are allowed in jobs ticked, and one program, ogr2ogr, with its SHA-256 and the box Allowed ticked.](../../../../assets/screenshots/portal-executor-page.png)

- **Interpreters** and their versions: the languages you can write a script in.
- **Scripts:** the box **Scripts are allowed in jobs**, unticked at first. A script can run any program the executor holds, so ticking this box allows all of them, whatever is ticked under **Programs**. The list of allowed programs only applies to **Run a program**. While the box is unticked, **Run a script** fails with "Scripts are not allowed: an administrator allows them first." (`error.code` is `missing`), and jobs that use it are listed under **Jobs not running**. Ticking or unticking the box is recorded in the audit log.
- **Programs:** what the installation put in the executor. A job can only run one after an administrator ticks **Allowed**. None are allowed at first, and ticking or unticking is recorded in the audit log. You can't upload a program from the console. A job that names a program that isn't allowed, or is no longer in the executor, doesn't run, and is listed under **Jobs not running** with the reason.

Both actions are only for a job's own actions (not a form, flow or endpoint), and only administrators can add or change them. They give the run:

- **Arguments:** a list of expressions, each worked out and passed as one argument. They never go through a shell, so `; rm -rf /` arrives as exactly that text and nothing more.
- **Input:** an expression written as JSON to standard input, at most 1 MB.
- **Folder and names of the files to read:** at most 20 files and 50 MB together, which the script finds under `in/`. The files are read with the rights of the person the job runs as.
- **Folder for the files made:** whatever the script writes under `out/` is saved there: at most 20 files, at most 10 MB each and 50 MB together, of the kinds Files accepts. Only plain files count. A link, whatever it points to, fails the run. A name containing `..` or `/`, or a file of a kind Files doesn't accept, fails the action and writes nothing: either all the files are written or none are.
- **Longest time:** 1 to 170 seconds (30 if left empty), and never more than the job's remaining time minus 10 seconds, so that **When it fails** can still run. **Most memory:** 64 to 1024 MB (256 if left empty). **The output is JSON** reads standard output as JSON.

![The job's Actions tab with Run a script open: the language python3, the script in an editor with its syntax coloured, the arguments one to a line, and the input.](../../../../assets/screenshots/portal-job-run-script.png)

What it keeps (**Keep it as**): `exitCode`, `stdout` (the text, or the JSON when asked), `stderr` (at most 64 KB, also copied to the run's log), `files` (the names saved) and `durationMs`. The action fails when the exit code isn't 0, when it runs out of time or memory, when the output isn't JSON though JSON was asked for, or when the output is too large. **When it fails** reads `error.code`: `exit`, `timeout`, `memory`, `output`, `busy`, `unavailable`, `missing` or `changed`, and `error.message`.

Each run gets a directory of its own, removed afterwards. It runs as an unprivileged user with no network, none of the portal's environment, no access to the portal's database or connectors, and a limit on processes. A script that runs past its time is stopped, along with every process it started.

The executor has 4 places, and your portal never holds more than 2 of them (so another portal of the installation always finds one free). A third run of yours waits its turn within the job's time. At most 4 can wait, and when the line is full, the run fails with `busy`. Each run is also a separate user in the executor, so it can't read another run's files, the executor's memory or its secret. When a run ends, every process it started, in whatever group or session, is stopped before the next run takes its place. Before each run of a program, the executor checks that the program's file is the one the installation declared. If it isn't, the run is refused ("The program is no longer the one declared") and the refusal is recorded in the audit log.

## Run JavaScript

**Run JavaScript** (under **Code**, in a form, flow, endpoint or job) runs the body of a JavaScript function on the server. It reads `input`, an object built from the expressions **Input** names, and returns a value:

![The job's Actions tab with Run JavaScript open: the code in an editor with its syntax coloured, the input linii, the longest time 1000 and the name total.](../../../../assets/screenshots/portal-job-run-javascript.png)

- The value returned must be JSON and at most 1 MB. `console.log` writes to the run's log (at most 64 KB):

![The log of a run of the job: "info: linii: 3", written by console.log, and "info: Total kg: 60", the sum the code returned.](../../../../assets/screenshots/portal-jobs-run-javascript-log.png)

- The code is at most 64 KB. It runs in a JavaScript engine compiled to WebAssembly (QuickJS), in its own process, which is stopped if it goes past its **Longest time** or its 64 MB. **Longest time** is 100 to 5000 ms (1000 if left empty), never more than the run has left. A form or an endpoint anyone may send gets one second at most, and one place at a time. The code has no network, files, modules (`require`, `import`, `fetch`) or timers, and nothing carries over from one run to the next.
- A thrown error becomes the action's error, with its message. **When it fails** reads `error.code`: `exception`, `timeout`, `memory` or `output`. A value that isn't JSON, such as a function, fails with "The result is not JSON."
- At most 10 JavaScript actions run in one run. In a flow's tests the code runs just as it does everywhere else, and nothing outside is touched.
- Only administrators can add or change this code. A save by anyone else is refused and recorded in the audit log. Proposed changes list every action that runs code, with its changes, among the things to look at closely.

JavaScript in people's browsers is never run: pages never run script written by a site's author.

## Send mail

A job can send email, just as forms do. Its mail leaves once the run has finished successfully, within the portal's hourly allowance, and each job can send to at most 100 recipients an hour.

## What it may do

The actions can read what started the job, the person, the site, whatever earlier actions kept, and the named values. They can also call [flows](/portal/sites/flows/). A run has three minutes.

A job doesn't show anything on a page or answer anyone. It can't use a [connector](/portal/sites/connectors/) that signs in as each person, because nobody is at the keyboard.
