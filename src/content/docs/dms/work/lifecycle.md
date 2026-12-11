---
title: The life of a document
sidebar:
  label: Lifecycle
---

For everyone: the five states a document passes through, the button for each step and who holds it. Each step is taken by a person; the DMS does not route documents to anyone.

## The states

| State | Meaning |
|---|---|
| **Draft** | Where every new document starts. Its content can change. |
| **Validated** | Someone has checked that the type and the metadata are complete. Its content can still change. |
| **Approved** | Someone with the right has approved it. Its content is fixed. |
| **Published** | Released for use. Its content is fixed. |
| **Archived** | Closed. Its content, metadata and place are fixed; people can still comment on it. |

The **Life of the document** card on the document page shows the current state, the next step and how long the document is kept.

![Life of the document: a draft, with Validate offered](../../../../assets/screenshots/dms-lifecycle-card.png)

## The steps

| From | To | Button | Held by default by |
|---|---|---|---|
| Draft | Validated | **Validate** | Standard user, Electronic archivist, Archive administrator |
| Validated | Approved | **Approve** | Electronic archivist, Archive administrator |
| Approved | Published | **Publish** | Electronic archivist, Archive administrator |
| Approved or Published | Archived | **Archive** | Electronic archivist, Archive administrator |
| Validated, Approved or Published | Draft | **Reopen** | Electronic archivist, Archive administrator |

The last column lists the built-in roles. Your administrator may have changed them or added others, such as an Approver who validates, approves and publishes. You only see the buttons you are allowed to use, and you cannot skip a step. A role can be limited to one unit, to certain document types or to certain states.

![The Approve button offered to the Secretary General on a signed contract](../../../../assets/screenshots/dms-lifecycle-approve.png)

## Rules for every step

- You must be able to read the document, and it must not be checked out.
- **Validate** needs a type and all of that type's required fields. The page tells you what is missing.
- **Archive** first asks "Archive the document?" and warns that an archived document becomes read-only. The document's file must also have passed its reception, which you can see on the document's **Archive** tab.
- A document whose type is set to **Anonymize before publishing** cannot be published until its current version is an anonymized one that a person verified, and not while the title or the text still holds personal data. The page then says "The document is published only as an anonymized, confirmed version: anonymize it and confirm the result." or "The anonymized version or the document's title still holds data that the records give or that a pattern finds: anonymize the document again, or change the title." ([Anonymizing documents](/dms/work/anonymization/)).
- If a colleague moved the document on before you, your step is refused and the page reloads with the buttons that now apply.

![The confirmation before a document is archived](../../../../assets/screenshots/dms-lifecycle-archive.png)

Every change of state is recorded in the **History** tab and in the audit log.

## Archived by the system

A document can reach **Archived** without anyone pressing the button. An administrator of a document type may set that the type's documents are archived a number of days after they are approved, after they are published or after their dosar is closed ([Document types](/dms/admin/document-types/)). Once a day, in the early hours, the DMS archives the documents of such a type that are due, on the same conditions as **Archive**: nobody has the document checked out, and its file passed the check at reception or was accepted. The step is made in the name of the person who last saved the type's rule, with the access that person holds, and the **History** tab says that it was automatic.

A document that does not meet the conditions stays as it is, and the archivist sees it in the report **Automatic archiving exceptions** with the reason ([Archive reports](/dms/archive/reports/)). The next day's run archives it once the reason is gone. If a person who set the rule is deactivated, or may not archive the document, the documents of the type wait until an administrator takes the rule over with **Make the archives in my name**.

## What each state allows

| Action | Draft | Validated | Approved | Published | Archived |
|---|---|---|---|---|---|
| Read, download, compare versions | yes | yes | yes | yes | yes |
| Comment | yes | yes | yes | yes | yes |
| Edit title, type and metadata | yes | yes | no | no | no |
| Add a version or go back to one | yes | yes | no | no | no |
| Add the signed scan | no | no | yes | no | no |
| Attach or detach a document | yes | yes | no | no | no |
| Check out | yes | yes | no | no | no |
| Move to another folder | yes | yes | yes | yes | no |
| Ask for signatures, sign or refuse | yes | yes | yes | yes | no |
| Delete (a draft nothing holds, by a person who may delete drafts) | yes | no | no | no | no |
| Start an ad-hoc circuit | yes | yes | yes | yes | yes |
| Anonymize | yes | yes | yes | no | no |

## Deleting a draft

A draft is the one state a person can delete a document from, with **Delete** on its page or in its row in the library, when they hold "Deletes drafts". The deletion is final and leaves no record in the archive, so the DMS refuses a draft that was ever used (registered, signed, asked to sign, in a Keel flow) and one that is held, checked out or being read. The reasons are in [The document page](/dms/work/document-page/#deleting-a-draft). A document in any other state leaves the DMS only through a [selection](/dms/archive/selection/).
