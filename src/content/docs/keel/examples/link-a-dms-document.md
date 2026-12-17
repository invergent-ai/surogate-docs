---
title: 'Example: link a DMS document'
sidebar:
  label: Link a DMS document
---

A process or a case that works on a document of the document system (the DMS) has to be linked to it. The link is how the DMS knows which cases and processes hold a document. It lists them on the document's page, and it sends each one an event when something happens to the document, such as **approved** or **moved**. The DMS sends an event only to a link that is open, so a process that waits for an event links its document first.

When the DMS starts a process itself, with a start rule on a folder, it links the document to the process as soon as Keel accepts the start. A flow that starts another way has to make the link itself: a person starts the process and gives the document's id, a form or another process passes it on, or a case works out later which document it is about. A system step does that. It makes the link in the DMS, in the name of the case or process that runs. It is also safe to put in a flow that the DMS starts: it finds the link that exists, and it opens one that was closed.

## The call

The step is an ordinary [system step](/keel/builder/steps/#a-system) (or, in a process, a service task that calls a system) with these settings:

| Setting | Value |
|---|---|
| **Method** | `PUT` |
| **Path** | `/api/keel/process/{case.id}/documents/{dms_document}` for a process, `/api/keel/case/{case.id}/documents/{dms_document}` for a case |
| **Body** | `{"number": {"$case": "number"}, "type": {"$case": "type"}}` |
| **Accept statuses** | `403, 404, 409, 410, 422`, so that a refusal of the DMS reaches the flow as an answer. |

![The Call tab of the service task Link the document in the DMS: the connection dms, the method PUT, the path, the accept statuses, the timeout, and the headers and the body as JSON.](../../../../assets/screenshots/keel-examples-dms-call.png)

`{case.id}` is the id of the instance or case that runs the step, and `{dms_document}` is the variable (or field) that holds the document's id. `{"$case": "number"}` and `{"$case": "type"}` are the number of the instance or case and its type, which Keel fills in: a process's type reads as `process:` followed by its key.

The DMS answers with `created`: **true** the first time, **false** when the link was already there. A link that was closed is opened again. So the call is safe to repeat, and Keel repeats it by itself when the DMS is busy or does not answer.

## The connection

The step goes through a connection to the DMS. A process has its own connections, on the **Connections** tab of its page (see [Connections](/keel/builder/connections/) for what each setting is). Set:

| Setting | Value |
|---|---|
| **Base URL** | The address of your DMS. |
| **Authentication** | **Bearer token**. |
| **Idempotency-key header** | `Idempotency-Key`, so that the DMS tells a repeated call from a new one. |
| **Acting person header** | `X-Sdms-Act-As`. |
| **Default timeout (seconds)** | `30`. |

![The Connections tab of the process dms-link-check in a draft: the connection dms with its Base URL, Bearer token, the Idempotency-key header, the Acting person header and the timeout of 30 seconds.](../../../../assets/screenshots/keel-examples-dms-connection.png)

Then set the credential on the published connection: the key of a [service account](/dms/admin/people/#service-accounts) of the DMS. Ask the people who run your DMS to make it. The account has to be allowed to act for people, or the DMS refuses every call that names a person.

## The headers

Send five headers. The DMS takes the four `X-Keel-*` headers all together or not at all, and writes them in its audit log, so a person reading the document's history sees that Keel linked it, and for which case and step. Type them in the **Headers** box as one JSON object:

```json
{
  "X-Keel-Type": {"$case": "type"},
  "X-Keel-Id": {"$case": "id"},
  "X-Keel-Number": {"$case": "number"},
  "X-Keel-Step": "link",
  "X-Sdms-Act-As": {"$acted": "confirm"}
}
```

What each one is:

| Header | Value | What it is |
|---|---|---|
| `X-Keel-Type` | `{"$case": "type"}` | The type of the case or process. |
| `X-Keel-Id` | `{"$case": "id"}` | Its id. |
| `X-Keel-Number` | `{"$case": "number"}` | Its number. |
| `X-Keel-Step` | `"link"` | A fixed word that names this step. |
| `X-Sdms-Act-As` | `{"$acted": "confirm"}` | The person who last completed the task `confirm`. |

With `X-Sdms-Act-As`, the DMS links as that person and applies that person's rights: they must have signed in to the DMS once, belong to its organisation and be able to read the document. Name a task a person has already completed by the time the step runs. When nobody has completed one yet, as at the very start of a process, leave this header out. The call then acts as the service account itself, which is what the [ad-hoc circuit](/keel/examples/ad-hoc-circuit/) does.

## The shipped sample

Keel ships the process **dms-link-check** with its connection **dms**, as a starting point. It does the following:

1. A person completes **Confirm the document**. The process starts with the variable `dms_document`, which a DMS start rule sends or a person types.
2. **Link the document in the DMS** makes the call above, acting as the person who confirmed. It keeps the status of the answer in `dms_status` and the code in `dms_code`, and the field `created` of the answer in `linked`.
3. When the status is in the 200s, **Read the document in the DMS** reads the document and keeps its state in `dms_state`, and the process ends.
4. For any other answer, a person gets the task **Fix the link**. Completing it ends the process and does nothing in the DMS.

To use it, publish the process and its connection together in a draft, set the credential, and create the queue `documents`, where the tasks go. Your administrator can install the sample files. The sample declares the variables `dms_document` and `dms_folder`, which a DMS start rule sends.

## When the DMS refuses

The sample sends every answer that is not in the 200s to **Fix the link**, with the status in `dms_status` and the code in `dms_code`:

| Answer | What it means | What to do |
|---|---|---|
| 403 `forbidden` | The person the call acts for may not read the document. | Link the document by hand from the page of the case or instance, or start again with someone who can read it. |
| 403 `deactivated` | The person the call acts for is deactivated in the DMS. | Ask the DMS administrators. |
| 404 `document-not-found` | The document is not there. | Check the id. |
| 422 `keel-subject-invalid` | The number or the type the call sent is one the DMS cannot take. | Check the body of the step. |
| 422 `act-as-unknown`, `act-as-invalid`, `keel-context-invalid`, 403 `act-as-forbidden` | The acting person is not one the DMS knows, a header is wrong, or the service account may not act for people. | Ask the DMS administrators. A person the DMS does not know has to sign in to the DMS once. |

A 401 is not an answer the flow sees: the key was revoked or is wrong, and the instance holds an incident that a supervisor retries once the key is set again. A 408, a 429 or a server error is tried again by Keel, as for any [system step](/keel/builder/steps/#a-system).

## What a person sees

The linked documents show on the page of the case or the instance, in the card **DMS documents**. See [DMS documents](/keel/business/open-process/#dms-documents). A person can also add or remove a document there by hand; the step does the same thing for the flow.
