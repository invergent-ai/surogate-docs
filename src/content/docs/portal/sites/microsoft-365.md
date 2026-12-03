---
title: Files in OneDrive and SharePoint
description: List, send, keep, share and recycle files in a OneDrive or a SharePoint library from jobs, through Microsoft 365.
---

The **Microsoft 365** extension lets your jobs work with files in a user's OneDrive or in a SharePoint site's document library.

It talks to Microsoft Graph. For example, a job can file the CVs from a careers form in the HR site, another can keep a Word contract from SharePoint as a PDF in the portal, and an administrators' page can list a folder. Like every extension, it is open to every tenant of the portal.

Documents are edited in the portal's own document management, not in Microsoft 365 for the web.

## Connect Microsoft 365

The portal signs in as an app registered in your Microsoft Entra directory. It never signs in as a person.

1. In Microsoft Entra, register an app and give it a client secret. Keep the directory (tenant) id, the app's id and the secret.
2. Give the app Microsoft Graph **application** permissions, with an administrator's consent:
   - a user's OneDrive: `Files.ReadWrite.All`;
   - a SharePoint site: `Sites.ReadWrite.All`, or better, `Sites.Selected` with just that one site granted to the app, so it can reach nothing else.
3. On **Connectors**, make a connector of the kind **Microsoft 365 (OneDrive or SharePoint)**, with the directory id and the app's id. Under **Works in**, either choose **A SharePoint site's document library** and write the site's address without `https://`, such as `contoso.sharepoint.com/sites/hr`, or choose **A user's OneDrive** and write the user's sign-in name.
4. Set its credential: the client secret.

**Test** asks Microsoft for a token and looks up the library. It changes nothing. Permissions you give the app take a few minutes to apply, so if it fails at first, wait and press **Test** again.

Each connector works in one library: a site's default **Documents** library, or one user's OneDrive for work or school. Personal OneDrive accounts can't be reached. When the secret expires, the steps that use it tell you so: make a new secret in Entra and set it.

## The actions

- **List a OneDrive or SharePoint folder** returns the files and folders inside a folder: their ids, names, sizes, links, whether each is a folder, and whether there are more. You name a folder by its path in the library, such as `/Candidați/2026`. `/` is the top of the library.
- **Send a file to OneDrive or SharePoint** sends a file from the portal's folders, up to 10 MB, into a folder that must already exist. A mistyped path never creates folders. If a file with the same name is already there, it is kept and the step fails, unless you tick **Replace a file of that name**. Then the file keeps its id and its sharing, and gets a new version. A folder with that name is never touched.
- **Keep a OneDrive or SharePoint file** copies a file from the library into a portal folder, either as it is or as a **PDF** that Microsoft makes from a Word, Excel, PowerPoint, OpenDocument, RTF or CSV file (the portal file's name then ends in `.pdf`). Folders, OneNote notebooks and shortcuts to other libraries aren't downloaded.
- **Share a OneDrive or SharePoint file** shares a file or folder with one email address, to read or to edit (and tells them by email if you tick it). It can also make a link for **the organization** or for **anyone**, and people with such a link can only read. Whether outside people and links for anyone are allowed is up to your Microsoft 365 tenant's own policy.
- **Move a OneDrive or SharePoint file to the recycle bin** moves a file to the library's recycle bin, where it can be restored. Folders are never moved.

Each step keeps Microsoft's answer, so later steps can use a file's id or link.

## Who may do what

- **Administrators** and **jobs** use every action.
- **A job started by anything but time** (a record, a person's change, mail, a payment, an app's event, a page request) can't share, replace or recycle files, because what started it was written by others. It can still list files, send new ones and keep them.
- **Forms anyone may send and endpoints anyone may call** can't use any of these actions. A careers form keeps its files in the portal, and a job started by the new record sends them on.
- Folder paths are written in the step itself, never taken from what a person typed. A file's id can come from an earlier step or from a record. So a job that keeps the file a record names will keep whatever that record names in the connector's library. Use a dedicated app with `Sites.Selected` and give it only the site the portal needs.

## Limits

- Files up to 10 MB, in each direction. PDFs that Microsoft makes can be up to 10 MB.
- A list returns up to 1,000 items (100 if you don't set a number).
- When Microsoft asks the portal to slow down, the step tells you how many seconds to wait. It isn't retried on its own.
- Up to two calls at once per connector, and up to 20 extension calls per run.
