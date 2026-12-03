---
title: Files in Google Drive
description: The googledrive connector and the googleDriveList, googleDriveUpload, googleDriveDownload, googleDocFromTemplate, googleDriveShare and googleDriveDelete actions, as the site's configuration writes them.
---

This page shows how the site's configuration writes the connector and its actions. For what they do and who may run them, see [Files in Google Drive](/portal/sites/google-drive/).

## The connector

```yaml
# connectors/drive.yaml: a service account acting as a Workspace user
name: { ro: Drive, en: Drive }
kind: googledrive
signIn: serviceAccount
subject: registratura@primaria.ro
```

```yaml
# connectors/drive-account.yaml: a Google account connected from the console
name: { ro: Drive, en: Drive }
kind: googledrive
signIn: account
clientId: 123456789012-abc123def456ghi789.apps.googleusercontent.com
```

- `signIn` is `serviceAccount` (its credential is `serviceAccountKey`) or `account` (its credentials are `clientSecret` and `refreshToken`, and only **Connect** sets them).
- `subject` is optional and only for a service account: the Workspace user it acts as. `clientId`, only for an account, is the OAuth client's id.
- `timeoutMs` is at most 60,000, and 30,000 if you leave it out. This connector doesn't accept `baseUrl`, `auth`, `test` or `perUser`.

## The actions

```yaml
- type: googleDriveList
  connector: drive
  folderId: 0AbCdEfGhIjKlMnOpQ
  nameContains: form.search
  max: "50"
  into: found
- type: googleDriveUpload
  connector: drive
  folder: cvs
  name: vars.application.cv
  toFolderId: 0AbCdEfGhIjKlMnOpQ
  into: sent
- type: googleDriveShare
  connector: drive
  fileId: vars.sent.id
  role: reader
  email: vars.application.email
  notify: false
- type: googleDocFromTemplate
  connector: drive
  templateId: 1aBcDeFgHiJkLmNoPqRsT
  toFolderId: 0AbCdEfGhIjKlMnOpQ
  name: "'Contract ' + vars.number"
  values:
    client: vars.name
    date: vars.date
  into: doc
- type: googleDriveDownload
  connector: drive
  fileId: vars.doc.id
  toFolder: contracts
  toName: "'contract-' + vars.number + '.pdf'"
  as: pdf
  into: kept
- type: googleDriveDelete
  connector: drive
  fileId: vars.doc.id
```

- `folderId`, `toFolderId` and `templateId` are literal values: a Drive id (10 to 200 letters, digits, `-` and `_`), or `root` for a folder. `fileId`, `name`, `toName`, `nameContains`, `max` and `email` are expressions.
- `googleDriveList` keeps `{files: [{id, name, mimeType, size, modifiedTime, webViewLink, folder}], more}`; `googleDriveUpload` keeps `{id, name, webViewLink}`; `googleDriveDownload` keeps `{id, name, mimeType, size}`; `googleDocFromTemplate` keeps `{id, name, webViewLink, missing}`; `googleDriveShare` keeps `{id}`; `googleDriveDelete` keeps nothing.
- `convert` and `replace` are `true` or `false`, and can't both be `true`. `as` is `pdf`, `docx`, `odt` or `txt` for a Doc; `pdf`, `xlsx`, `ods` or `csv` for a Sheet; and `pdf`, `pptx`, `odp` or `txt` for Slides. The portal file's name ends with that extension.
- `googleDriveShare` takes either `email` or `anyone: true`, never both. `role` is `reader`, `commenter` or `writer`, and doesn't go with `anyone`. `notify` (with `email`) is `true` unless you write `false`.
- `values` names at most 50 placeholders, spelled as the template writes them between `{{` and `}}`: letters, digits, `.`, `-` and `_`.

## Load checks

- A form with `public: true`, or an endpoint with `access: public` or a `cache`, can't use these actions: `google_drive_public`.
- A job that isn't started by time (`every`, `at`, `daily`, `cron`) can't run `googleDriveShare`, `googleDriveDelete`, or `googleDriveUpload` with `replace: true`. That holds for its actions, its `onError`, and the endpoints and flows they reach: `google_drive_untrusted`.
- A `googleDriveShare` with both `email` and `anyone`, or with neither: `share`.
