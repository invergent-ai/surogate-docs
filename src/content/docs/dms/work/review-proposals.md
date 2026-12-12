---
title: Review the filing proposals
sidebar:
  label: To review
---

For people who file documents: when your institution has connected a language model, it suggests a type, folder, title and values for a new document, and you confirm, change or dismiss the suggestion.

A suggestion is only a proposal. It sits beside the document, and nothing about the document changes until a person confirms it. If no model is connected, no proposals are made and **To review** stays empty.

## When a proposal is made

After the text of a version has been read ([Upload documents](/dms/work/upload/)), the DMS asks the model how to file the document, when all of these hold:

- the version is still the current one of its document;
- the document does not yet have a type and a value for each required field of it;
- the text is not empty;
- the model suggests something that is new and valid.

The model sees the file name, the beginning of the text (the first 12,000 characters unless your IT team chose another size), the document types with their fields and the library folders. It can only name types and folders that exist, and never a user folder, which is someone's own arrangement. Values that do not fit their field are dropped without a word. People and units are never proposed. What the document already has is left out.

A document has at most one waiting proposal: a newer version replaces the older proposal.

## Who sees a proposal

The people who may edit the document: those who hold **Edits documents** over it, or, for a document without a type, the person who filed it. Nobody can confirm a proposal for another person.

## The To review page

**To review** in the menu lists the proposals, newest first, 50 to a page. The number on the menu item is how many wait for people with your rights. A row shows the title of the document and, in a few words, what is proposed: the type with the folder (for example "Contract, in Contracte"), else the folder alone, else "New title". Choose a row to see its card on the right:

- the title of the document, as a link, and "Proposed by {model} on {date}";
- a table with **Field**, **Now** and **Proposed**: the **Document type**, the **Folder** (its path), the **Title** and the values of the type's fields. **Now** is what the document has today.

The same card appears at the top of the **Metadata** tab of the document, under **Proposed filing**, for anyone who may edit it.

## Confirm, change or dismiss

| Button | What it does |
| --- | --- |
| **Confirm** | Applies the proposal as it is: the type, the title and the values as one change, then the move to the proposed folder. |
| **Edit** | Opens a form with the title, type, folder and values to change before you confirm. Under **Folder**, "The current folder" means: do not move the document. |
| **Dismiss** | Closes the proposal without changing the document. |

**Confirm** works under your own rights, exactly as if you had made the changes by hand. The document must be a draft or validated and not checked out by someone else, you need the rights to change the type and to move it, and the values must satisfy the type. If any of that fails, nothing is applied, the proposal stays waiting and you see the reason. For an approved, published or archived document, choose **Reopen** first, or dismiss the proposal ([Document lifecycle](/dms/work/lifecycle/)).

After you confirm, the change is in the **History** tab like any other, and confirming and dismissing are recorded in the audit log. If somebody else confirmed or dismissed the proposal first, or a newer one replaced it, you are told so and the list loads again.

## Check what the model suggests

The model can be wrong. It reads only the start of the text, and it knows nothing outside the document and your lists of types and folders. Read each proposal before you confirm it. Your IT team can tell you which model your institution uses and where it runs.

## Connecting a model

Your IT team sets three things, once: the address of a chat service that follows the common chat format and can answer in a fixed structure, the name of the model, and, when the service asks for one, a key. Until the address is set, no proposals are made. The same model also reads handwriting in capture templates when no model is named for it ([Capture templates](/dms/admin/capture-templates/)).
