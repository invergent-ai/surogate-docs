---
title: Files in OneDrive and SharePoint
description: The microsoft365 connector and the microsoftDriveList, microsoftDriveUpload, microsoftDriveDownload, microsoftDriveShare and microsoftDriveDelete actions, as the site's configuration writes them.
---

This page shows how the site's configuration writes the connector and its actions. For what they do and who may run them, see [Files in OneDrive and SharePoint](/portal/sites/microsoft-365/).

## The connector

```yaml
# connectors/hr-files.yaml: a SharePoint site's document library
name: { ro: Dosare HR, en: HR files }
kind: microsoft365
directory: 0f3c2a1b-5d6e-4f70-8a9b-0c1d2e3f4a5b
clientId: 6a1d4c2e-7b3f-4e8a-9c0d-1e2f3a4b5c6d
driveOf: site
site: contoso.sharepoint.com/sites/hr
```

- `directory` and `clientId` are GUIDs.
- `driveOf` says whose files you reach. Set it to `site` and give `site`: a `*.sharepoint.com` host followed by `/sites/<name>` or `/teams/<name>` (leave the path off for the root site). Or set it to `user` and give `user`: the person's sign-in name.
- The credential is `clientSecret`.
- `timeoutMs` is at most 60,000. Leave it out and you get 30,000.
- `baseUrl`, `auth`, `test` and `perUser` aren't accepted on this kind of connector.

## The actions

```yaml
- type: microsoftDriveList
  connector: hr-files
  path: /Candidați/2026
  max: "50"
  into: found
- type: microsoftDriveUpload
  connector: hr-files
  folder: cvs
  name: vars.application.cv
  toPath: /Candidați/2026
  into: sent
- type: microsoftDriveShare
  connector: hr-files
  itemId: vars.sent.id
  role: read
  email: vars.application.recruiter
  notify: true
- type: microsoftDriveDownload
  connector: hr-files
  itemId: vars.contract.id
  toFolder: contracts
  toName: "'contract-' + vars.number + '.pdf'"
  as: pdf
  into: kept
- type: microsoftDriveDelete
  connector: hr-files
  itemId: vars.old.id
```

- `path` and `toPath` are literal text, not expressions: either `/` on its own, or `/` followed by folder names separated by `/`, at most 400 characters in all. A folder name can't contain any of `" * : < > ? / \ |`, can't be `.` or `..`, can't start with a space or end with a space or a dot, and can't be a name SharePoint reserves for itself (`CON`, `_vti_`…).
- `itemId`, `name`, `toName`, `email` and `max` are expressions.
- What each action puts in `into`: `microsoftDriveList` gives `{items: [{id, name, size, folder, modifiedTime, webUrl}], more}`, `microsoftDriveUpload` gives `{id, name, webUrl}`, `microsoftDriveDownload` gives `{id, name, size}`, and `microsoftDriveShare` gives `{id, link}` (`link` is null when you share with a person). `microsoftDriveDelete` gives nothing.
- `replace` is `true` or `false`.
- `as` can only be `pdf`, and the portal file's name then ends with `.pdf`.
- `microsoftDriveShare` takes either `email` or `link` (`organization` or `anyone`), never both. `role` is `read` or `write`, and only `read` works with `anyone`. `notify` only goes with `email`.

## Load checks

The portal checks these rules when it loads the configuration, and refuses it with the code shown:

- A form with `public: true`, or an endpoint with `access: public` or a `cache`, can't use these actions: `microsoft_drive_public`.
- A job that isn't started by time (`every`, `at`, `daily`, `cron`) can't use `microsoftDriveShare`, `microsoftDriveDelete`, or `microsoftDriveUpload` with `replace: true`. That covers its actions, its `onError`, and the endpoints and flows they reach: `microsoft_drive_untrusted`.
- A `microsoftDriveShare` with both `email` and `link`, or with neither: `share`.
