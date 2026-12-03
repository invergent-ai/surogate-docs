---
title: Files in Google Drive
description: List, send, keep, share and throw away files in Google Drive from jobs, and make Google Docs from a template, such as a contract filled with a client's details.
---

The **Google Drive** extension lets your jobs work with files in [Google Drive](https://drive.google.com), and fill in Google Docs from a template.

For example, a job can send the CVs a careers form received to a shared drive, another can make a contract from a Google Doc template and keep it as a PDF in the portal, and an administrators' page can list a folder. Like every extension, it is open to every tenant of the portal.

## Connect Google Drive

A **Google Drive** connector can sign in in two ways. Either way, first turn on the **Google Drive API** and the **Google Docs API** in your Google Cloud project.

**As a service account.** This suits a Google Workspace best.

1. In the Google Cloud console, make a service account and a JSON key for it.
2. A service account has no files of its own. Either make it a member of a **shared drive** your steps use, or let it act as a Workspace user. For that, the Workspace's administrator delegates the scope `https://www.googleapis.com/auth/drive` to it (domain-wide delegation).
3. On **Connectors**, make a connector of the kind **Google Drive**, signing in as **A service account**. To act as a user, write their address under **User it acts as**.
4. Set the credential: paste in the whole key file.

**As a Google account.** This suits a single Google account outside a Workspace best.

1. In the Google Cloud console, make an **OAuth client** of type **Web application**. Publish its consent screen, or make it **Internal** in a Workspace. An app left in testing loses the accounts connected to it after seven days.
2. On **Connectors**, make a connector of the kind **Google Drive**, signing in as **A Google account, connected here**, with the client's id. Copy the address under **Address Google sends you back to** into the client's **Authorized redirect URIs**, exactly as written. Save.
3. Choose **Connect a Google account**, enter the client's secret, and allow Drive on Google's page. Leave Drive ticked, or nothing can be kept. The connector's page then shows which account is connected.

**Test** asks Google who the connector is in Drive. It changes nothing, and it also tells you if one of the APIs isn't turned on.

The account's sign-in ends if it goes unused for six months, if someone revokes it in their Google account, or if the client's secret changes. Steps then tell you so, and you connect again.

## The actions

- **List a Drive folder** returns the files in a folder: their ids, names, kinds, sizes, links, whether each is a folder, and whether there are more. You name a folder by its id, as Drive shows it in its address. `root` is the account's own My Drive. **Name contains** matches the start of a word in the file's name.
- **Send a file to Drive** sends a file from the portal's folders to a Drive folder, up to 10 MB. If a file with the same name is already in that folder, it is kept and the step fails, unless you tick **Replace a file of that name**. Then only its content changes, and it keeps its id, its shares and its history. A folder with that name is never touched. **Make it a Google Docs, Sheets or Slides file** turns a Word, Excel, PowerPoint, OpenDocument, text or CSV file into Google's own format. Such a file is always new, never a replacement.
- **Keep a Drive file** copies a Drive file into a portal folder. A Google Docs, Sheets or Slides file is saved in the format you choose: a Doc as PDF, Word, OpenDocument or text; a Sheet as PDF, Excel, OpenDocument or CSV (its first sheet); Slides as PDF, PowerPoint, OpenDocument or text. The portal file's name ends with that format's extension, such as `contract.pdf`.
- **Make a Google Doc from a template** copies a Google Doc into a folder under the name you give, and puts each value where the template says `{{name}}`, such as `{{client}}`. It keeps the new Doc's id and link, and lists any placeholders it didn't find. A value containing braces is put in exactly as written.
- **Share a Drive file** shares a file with one email address (to read, comment or edit), and tells them by email unless you untick it. Or it shares with **anyone with the link**, to read or comment only.
- **Move a Drive file to the trash** moves a file to Drive's trash, where it can be restored. Folders are never moved, since trashing a folder would take everything in it.

Each step keeps Google's answer, so later steps can use a file's id or link. Send a file, then share it; or make a Doc, then keep it as a PDF.

## Who may do what

- **Administrators** and **jobs** use every action.
- **A job started by anything but time** (a record, a person's change, mail, a payment, an app's event, a page request) can't share, replace or move files to the trash, because what started it was written by others. It can still list files, send new ones, keep them and make Docs.
- **Forms anyone may send and endpoints anyone may call** can't use any of these actions. A careers form keeps its files in the portal, and a job started by the new record sends them to Drive.
- The folders and templates a step names are written in the step itself, never taken from what a person typed. A file's id can come from an earlier step or from a record.

A service account or connected account can reach every file it can see in Drive. A job that keeps the file a record names will keep whatever that record names, so give the account only the folders the site needs.

## Limits

- Files up to 10 MB, in each direction. Google exports Docs, Sheets and Slides files of up to 10 MB.
- A list returns up to 1,000 files (100 if you don't set a number).
- A template takes up to 50 values.
- Each run makes a new Doc from a template, so a retried run makes a second one.
- Up to two calls at once per connector, and up to 20 extension calls per run.
