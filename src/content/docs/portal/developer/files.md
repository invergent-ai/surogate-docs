---
title: Files
description: A folder's file, public or secure, and a folder kept in a bucket.
---

This is the configuration behind [Files](/portal/console/files/). That page covers what people see, uploading, linking, moving and removing files, and where files are kept.

## A folder's file

Each folder is a file in the portal's files, `content/folders/<id>.yaml`. Administrators can also make folders on the console's [Folders](/portal/console/folders/) page. If you add comments to the file by hand, be aware that the console drops them when it saves the folder.

Here is `content/folders/forms.yaml`:

```yaml
name: { ro: Formulare, en: Forms }
public: true
permissions: { view: [signed-in], edit: [group:Registratura] }
```

- `name` is the folder's name, in Romanian and English.
- `public: true` makes it a public folder. Leave it out and the folder is secure.
- `permissions.view` lists who may open the files of a secure folder.
- `permissions.edit` lists who may edit the folder, besides the administrators.

## A folder kept in a bucket

To keep a folder's files in your own bucket, add `storage` to its file. Here is `content/folders/archive.yaml`, using a [bucket connector](/portal/developer/connectors/#a-buckets-file) called `archive-bucket`:

```yaml
name: { ro: Arhivă, en: Archive }
public: false
permissions: { view: [group:Staff], edit: [group:Registratura] }
storage:
  connector: archive-bucket
  prefix: city/archive/
```

- `storage.connector` names a connector of kind `bucket`.
- `storage.prefix` is where the folder's files sit inside the bucket. Use lower-case letters, digits, hyphens, underscores and slashes, end it with a slash, and keep it to at most 200 characters. If you leave it out, the prefix is the folder's id and a slash (`archive/`). Two folders can never share the same place in the same bucket.
