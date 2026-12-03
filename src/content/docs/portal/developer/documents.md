---
title: Documents
description: The dms.yaml file, the portal's documents and document widgets, and the jobs that take the DMS's events.
---

This is the configuration behind [Documents](/portal/sites/documents/). That page covers what people see of the DMS's documents on a page, how filing and downloads work, and what happens when the DMS doesn't answer.

## Connect the DMS in `dms.yaml`

Put `dms.yaml` at the top of the portal's files:

```yaml
api: https://dms.primaria.ro
app: https://dms.primaria.ro
```

- `api` is the DMS's API. Inside the same cluster you can also use its service address, such as `http://sdms.surogate-docs.svc`.
- `app` is the DMS's web app, where a document's link and its downloads take people.
- `timeoutMs` is how long the portal waits for the DMS, from 1,000 to 10,000 ms. Leave it out and you get 3,000.
- `uploadMb` is the largest file a person can file from a page, from 1 to 5,120 megabytes. Leave it out and you get 100. See [File documents from a page](/portal/sites/documents/#file-documents-from-a-page).
- `audience` is the name the portal uses for the DMS when it signs people in. Leave it out unless the DMS's administrator set a different one.
- `serviceKey` names the connector that holds the DMS's key for its events. See [The service key and a job](#the-service-key-and-a-job).

The DMS also has to trust the portal: see [Connect the DMS](/portal/sites/documents/#connect-the-dms).

## A folder on a page

In a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: rules
      app: portal
      widget: documents
      preferences:
        folder: 5d8e2c1a-1b2c-4d3e-8f90-112233445566
        limit: 10
        sort: newest
```

- `folder` is the DMS folder's id. Open the folder in the DMS and copy the id from its address.
- `limit` is how many documents to show, from 1 to 50. Leave it out and you get 10.
- `sort` is `title` (the default) or `newest`, which lists the most recently changed first.

If there is no `dms.yaml`, the widget is refused when the files are published.

## A folder with filing from the page

In a region of a page's file:

```yaml
- id: requests
  app: portal
  widget: documents
  preferences:
    folder: 5d8e2c1a-1b2c-4d3e-8f90-112233445566
    upload: true
    type: 3c8f7f6e-2a3c-4d5e-9f10-111213141516
```

- `upload: true` shows a form under the list, with a title and a file. Leave it out and the widget only shows the folder.
- `type` is the id of the DMS document type that new documents are filed under. Leave it out and they are filed with no type, if the folder allows that. If the type has its own folder in the DMS, new documents go there instead of the widget's folder, so they won't show up in this list.
- `uploadMb` in `dms.yaml` sets the largest file the form accepts: see [Connect the DMS in `dms.yaml`](#connect-the-dms-in-dmsyaml).

## One document on a page

In a region of a page's file:

```yaml
- id: regulation
  app: portal
  widget: document
  preferences:
    document: 0b8f7f6e-2a3c-4d5e-9f10-111213141516
    versions: 5
    upload: true
```

- `document` is the DMS document's id. Open it in the DMS and copy the id from its address.
- `versions` is how many of the newest versions to list, from 1 to 50. Leave it out and you get 10. A link below the list says how many older versions the DMS holds.
- `upload: true` lets people add a version from the page. Leave it out and the widget only shows the document.

## The service key and a job

To take the DMS's events, name the connector that holds the DMS's key in `dms.yaml`:

```yaml
api: https://dms.primaria.ro
app: https://dms.primaria.ro
serviceKey: dms-key
```

Here is a job that runs when a document changes state, in `jobs/document-approved.yaml`:

```yaml
trigger:
  dms:
    on: [document.state]
site: main
runAs: user:registratura@primaria.ro
actions:
  - type: log
    level: info
    message: '"Document " + trigger.document + " is now " + trigger.to'
```

- `serviceKey` names the secret connector that holds the DMS's key. Ask the DMS's administrator for a service key, add it as a secret [connector](/portal/developer/connectors/#a-connectors-file), set its value under **Connectors**, and name the connector in `dms.yaml` as `serviceKey`.
- `trigger.dms.on` lists the events that start the job, from the table in [The DMS's events in a job](#the-dmss-events-in-a-job).
- `runAs` is the person the job acts as.

## The DMS's events in a job

A [job](/portal/sites/jobs/) takes the DMS's events in its `trigger`:

| Event | When | What the run also reads |
|---|---|---|
| `document.created` | A document is made | `folder`, `type`, `source` |
| `document.version` | A new version becomes the current one | `version`, `versionId` |
| `document.state` | Its state changes | `from`, `to` |
| `document.moved` | It moves to another folder | `from`, `to` (the folders) |
| `document.updated` | Its title, type or a field changes | `fields`, the names changed |
| `document.deleted` | It is deleted after a selection | `selection` |

- **What the run reads:** `trigger.event` is the event, `trigger.document` is the document's id, and `trigger.at` is when it happened. Events never carry a title, a file name or anything the document says.
- **Also as events:** each one is also the portal event `portal/dms.<event>`, such as `portal/dms.document.state`, for [apps and webhooks](/portal/developer/apps/#events).

For what the key can see, and what happens when the portal can't read the DMS, see [When something happens in the DMS](/portal/sites/documents/#when-something-happens-in-the-dms).
