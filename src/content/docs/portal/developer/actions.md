---
title: Actions
description: The keys of an action list, its expressions, and each type of action with what it takes.
---

This is the configuration behind [Actions](/portal/sites/actions/). That page covers what people see when a form's actions run, and what an action can and can't do or reach.

## An action list

You write an action list under a form's `actions`. Flows, jobs and endpoints each have lists of their own. Every action has a `type`, and can also have:

- `description`: a note for whoever reads the file.
- `condition`: an expression that must be true for the action to run.
- `onSuccess`: actions to run after it succeeds.
- `onError`: actions to run when it fails. The list then carries on.
- `then: stop`: end the run after this action. `then: continue` lets the run carry on after a `message` or `redirect`.
- `errorMessage`: what the person is told if the run fails at this action, in each language.

A form's actions go in its file, `forms/<id>.yaml`, under `actions`, in the list named after the moment they run. `submitted` runs once the form has been sent and saved:

```yaml
actions:
  submitted:
    - type: set
      values:
        reference: '"REQ-" + string(now.getFullYear()) + "-" + form.county'
    - type: log
      level: info
      message: '"Request " + vars.reference'
    - type: message
      text:
        ro: "Cererea {{ vars.reference }} a fost primită."
        en: "Request {{ vars.reference }} was received."
```

- `set` builds `reference` from the year and the form's `county` field, and keeps it in `vars`.
- `log` writes a line to the run's log.
- `message` tells the person, in their language, that the request was received, including the reference. It also ends the run.

## Expressions

Values are calculated with [CEL](https://cel.dev), the same expression language Keel uses. An expression can read:

| Name | What it holds |
|---|---|
| `form` | What was sent, by field key |
| `submission` | `id`: the submission's id |
| `user` | The person who sent it (`id`, `name`, `email`, `roles`), or `null` for a visitor |
| `site`, `locale` | The site and the language |
| `now` | When the run started |
| `vars` | The values earlier actions set |
| `values` | The portal's [named values](/portal/sites/values/), as `values.<name>` |

Whole numbers are integers and everything else is a decimal. You can mix the two in arithmetic, so `form.price * 1.19` works whatever the person typed. Reading a field that wasn't sent is an error, so check it first with `has(form.phone)`. Any name not in the table above is refused when the file is saved. On top of CEL's own functions, you also get `replace(text, a, b)`, `urlEncode(text)`, `slice(list or text, from, to)`, `sort(list)`, `round`, `floor` and `ceil`.

## The actions

Extensions add more. There are [script and program actions](/portal/developer/executor/) and [portal administration actions](/portal/developer/portal-actions/). The [document actions](/portal/developer/document-actions/) make and read PDF, Word, Excel and CSV files and barcode images. The [file management actions](/portal/developer/file-management/) copy, move and rename files, and make and unpack ZIP archives.

| Type | What it does | Takes |
|---|---|---|
| `set` | Works out values into `vars` | `values: { name: expression }` |
| `group` | Runs actions together; its `onError` catches theirs | `actions` |
| `each` | Runs actions for each item of a list | `list`, `as`, `actions` |
| `repeat` | Runs actions a number of times | `times`, `as` (the count), `actions` |
| `throw` | Fails with a message | `message` |
| `stop` | Ends the run | |
| `log` | Writes a line in the run's log | `level` (`info` or `warn`), `message` |
| `wait` | Waits up to 5 seconds | `ms` |
| `parseJson` | Reads JSON text into a value | `from`, `into` |
| `toJson` | Writes a value as JSON text | `from`, `into` |
| `parseXml` | Reads XML into a value, refusing a DTD or an entity | `from` (an expression), or `folder` and `name` (a file); `into` |
| `runJs` | Runs the body of a JavaScript function on the server, in a sandbox | `code`, `input` (names to expressions), `timeoutMs` (100 to 5000), `into` |
| `message` | Tells the person something, and ends the run; `{{ vars.name }}` puts in a value an action set | `text`, in each language |
| `redirect` | Sends the person to another page, and ends the run | `to` |
| `callFlow` | Runs a [logic flow](/portal/sites/flows/#call-a-flow) and keeps its outputs | `flow`, or `contract` and `pick`; `inputs`, `into` |
| `callEndpoint` | Runs one of the portal's [endpoints](/portal/sites/endpoints/#private-endpoints) and keeps its answer | `endpoint`, `params`, `okStatus`, `into` |
| `appAction` | Runs an [app's action](/portal/sites/actions/#app-actions) and keeps its outputs | `app`, `action`, `inputs`, `connector`, `into` |
| `startCase`, `startProcess`, `sendMessage`, `sendSignal` | Start a case or process in [Keel](/portal/sites/keel/#start-cases-from-the-portal), or send it a message or signal | see Keel |
| `askAgent` | Asks one of your [agents](/portal/sites/assistants/) for an answer, a summary or a knowledge-base article, and keeps it | `agent`, `task`, `prompt`, `into` |
| `http` | Calls a service through a [connector](/portal/sites/connectors/#call-a-service) | `connector`, `method`, `path`, `query`, `headers`, `body`, `okStatus`, `into` |
| `sendSms` | Sends a [text message](/portal/sites/connectors/#text-messages-and-slack) through Twilio or Clickatell once the run ends well | `connector`, `to`, `text` |
| `slackMessage` | Posts to a [Slack channel](/portal/sites/connectors/#text-messages-and-slack) once the run ends well | `connector`, `text` |
| `sendPush` | Sends a [push notification](/portal/sites/connectors/#push-notifications-to-a-mobile-app) to a mobile app's devices through Firebase or Pushwoosh once the run ends well | `connector`, `to`, `title`, `text`, `link` |
| `email` | Sends an [email](/portal/sites/connectors/#email) once the run ends well, through the portal's mail server or [your own mail account](/portal/sites/connectors/#mail-accounts), with files | `to`, `subject`, `text`, `connector`, `attachments` |
| `sendNotification` | Sends a [notification](/portal/sites/notifications/) to people of the portal once the run ends well | `to`, `title`, `body`, `link` |
| `hash`, `hmac`, `randomToken`, `uuid` | [Hashes, signatures and random values](/portal/sites/connectors/#hashes-signatures-and-random-values) | |
| `listFiles` | Lists a [folder](/portal/sites/actions/#files)'s files | `folder`, `into` |
| `readFile` | Reads a file | `folder`, `name`, `encoding` (`text` or `base64`), `into` |
| `writeFile` | Writes a file | `folder`, `name`, `content`, `encoding` (`text`, `base64`, or `dataUrl` to [save a signature](/portal/sites/form-fields/#save-a-signature-as-a-file)) |
| `deleteFile` | Deletes a file | `folder`, `name` |

A `redirect` can go to a page on the same site, or to another https site that the form lists under `redirects`.

## Ask an agent

`askAgent` asks one of the agents in `agents.yaml` (an agent with its key) and keeps the answer. To ask from a job, see [Ask an agent from a job](#ask-an-agent-from-a-job).

- `task`: `chat` (the default) answers the prompt, `summary` summarizes it, and `article` turns it into a knowledge-base article with a title and sections. The answer comes back in the prompt's language.
- `prompt`: an expression that gives the text, up to 50,000 characters.
- `into`: where the answer is kept, as `{ text }`.

## Ask an agent from a job

Here it is in a job (`jobs/<id>.yaml`):

```yaml
trigger:
  record:
    model: requests
    on: [created]
site: main
runAs: user:clerk@primaria.ro
actions:
  - type: askAgent
    agent: helper
    task: summary
    prompt: '"Request: " + string(trigger.after.subject) + ". " + string(trigger.after.description)'
    into: summary
  - type: updateRecord
    model: requests
    id: trigger.id
    values: { summary: vars.summary.text }
```

- `agent`: an agent named in `agents.yaml`.
- `task`, `prompt` and `into` work as described under [Ask an agent](#ask-an-agent).
- `updateRecord` writes the answer into the request's `summary` field.

## Write a file

The file actions work on one of the portal's folders, defined in `content/folders/`.

Here's one in a form's action list:

```yaml
- type: writeFile
  folder: requests
  name: '"request-" + submission.id + ".txt"'
  content: '"From " + form.name + ": " + form.message'
```

- `folder`: one of the portal's folders, defined in `content/folders/`.
- `name`: an expression that gives the file's name, such as `request-<the submission's id>.txt`.
- `content`: an expression that gives the text to write.

## Records

These actions work on the records of a [data model](/portal/sites/data-models/):

| Type | What it does | Takes |
|---|---|---|
| `createRecord` | Adds a record | `model`, `values` (field: expression), `into` |
| `updateRecord` | Changes the fields given | `model`, `id`, `values` |
| `deleteRecord` | Deletes a record | `model`, `id` |
| `getRecord` | Reads one record | `model`, `id`, `into` |
| `findRecords` | Finds records by filterable fields | `model`, `where` (field: expression), `sort`, `limit` (at most 100), `into` |

A flow's test brings its own records: `records: { <model>: [ { ... } ] }`.

## UI actions

A form's actions can tell the page what to do once everything else has finished. These don't end the run, and at most 10 of them count:

| Type | What the page does | Takes |
|---|---|---|
| `notify` | Shows a notice above the thanks; `{{ vars.name }}` puts in a value an action set | `text`, in each language; `tone`: `info`, `success` or `warning` |
| `startGuide` | Starts a [user guide](/portal/sites/guides/) that applies to this page | `guide` |
| `reload` | Reloads the page after a moment | |
| `closeFormPopup` | Closes the [pop-up window](/portal/developer/layouts/#a-pop-up-window) of the form that ran it | `reload`: `none` (the default), `page` or `listing` |
| `closePopup` | Closes the pop-up window the form is in | `popup`: the id of a pop-up window block, none for the window the form is in; `reload` as above |

A close action closes its window once the run ends. `reload` then reloads nothing (`none`), the whole page (`page`), or just the listings on the page (`listing`, which fetch their rows again without reloading the page).

- When the form is sent, it tells the page which window it's in: `popup: "window:<id>"` for a form in a pop-up window block, and `popup: "form:<id>"` for a form in its own window (opened by its own button, or by a listing's Add or Edit). A form sent from anywhere else sends neither.
- If the form isn't in one of these windows, both actions do nothing. They note this in the run's log and are left out of the page's answer. `closePopup` with a `popup` that isn't the form's own window closes nothing.
- A `popup` is refused (`unknown_popup`) if no page on any site offering the form has a pop-up window block with that id.
- Like the other UI actions, these don't end the run, count toward the 10, and are refused in flows. A `redirect` takes priority over them.

## When something fails

Inside `onError`, `vars.error.message` tells you what went wrong.

## An app's action

You can call an app's action from a form, flow, job or endpoint:

```yaml
- type: appAction
  app: sms
  action: send
  inputs:
    to: form.phone
    text: '"Cererea dvs. a fost înregistrată."'
  connector: sms-gateway
  into: sent
```

- `app` and `action`: the approved app and the action its manifest declares.
- `inputs`, `connector` and `into` are described under [App actions](/portal/sites/actions/#app-actions).
- `connector` names a connector of the app's type, if the action needs one. An administrator sets its credentials under **Connectors**.
- Afterwards, `vars.sent` holds the action's outputs.
