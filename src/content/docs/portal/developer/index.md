---
title: For developers
description: The site's configuration as files, for version control and CI, over the same settings the console edits.
---

You can set up everything about a site in the console. Developers also get a second way in: the same configuration as files in a folder. Keep the folder under version control, review changes in pull requests, and push it from CI. Both ways edit the same thing. A change saved in the console shows up in your files at the next pull, and a change you push shows up in the console.

The pages in this section are the reference for those files. There's one page per feature, with examples and an explanation of each key. Each one links back to the user guide page that describes what the feature does for people.

A few features don't have a console screen yet. Their user guide page says so and links to the matching page here.

## The files

The portal keeps every site's files itself. Each saved change, whether it comes from the console or a push, becomes a [version](/portal/console/versions/) that an administrator can open, compare and undo.

A config folder holds one YAML file per thing. Here are some of them:

| File | What it holds |
| --- | --- |
| `sites/<site>/site.yaml` | a site: its name, languages, home page, and who may see and edit it |
| `sites/<site>/pages/<page>.yaml` | a page: its title, layout and what each part holds |
| `sites/<site>/layouts/`, `fragments/`, `templates/` | the site's own [layouts](/portal/developer/layouts/), [fragments and page templates](/portal/developer/layouts/#a-fragment) |
| `sites/<site>/design/` | the site's [look](/portal/developer/design/) |
| `apps/<id>.yaml` | an [app](/portal/developer/apps/) the portal shows |
| `forms/<id>.yaml` | a [form](/portal/developer/forms/) |
| `connectors/<id>.yaml` | a [connector](/portal/developer/connectors/) to another service |
| `flows/`, `values/`, `contracts/` | [logic flows](/portal/developer/flows/) and [named values](/portal/developer/values/) |
| `models/<id>.yaml` | a [data model](/portal/developer/data-models/) |
| `endpoints/<id>.yaml`, `jobs/<id>.yaml` | [endpoints](/portal/developer/endpoints/) and [jobs](/portal/developer/jobs/) |
| `content/` | [content types](/portal/developer/content-types/), vocabularies, libraries, collections and [folders](/portal/developer/files/) |
| `agents.yaml`, `keel.yaml`, `dms.yaml` | the [agents](/portal/developer/assistants/), [Keel](/portal/developer/keel/) and the [DMS](/portal/developer/documents/) |
| `environments.yaml` | the [environments](/portal/developer/environments/) this portal sends versions to |

Run `portal schema --out <dir>` to write the JSON Schema of every file, so your editor can check and complete them.

## Pull and push

The [command line](/portal/developer/command-line/) moves files between a folder and the portal, using a [token](/portal/console/tokens/) of your own:

1. `portal config pull ./portal-config` writes the site's newest files into the folder. Your token needs **Read users, groups and settings**.
2. Change the files, then [check them](/portal/developer/check-a-site/) with `portal check ./portal-config`.
3. `portal config push ./portal-config -m "<what changed>"` saves the folder as the site's next version. Your token needs **Change users, groups and settings**.

A few things to know about pushing:

- If a push would break the site, nothing is saved. You get "Nothing was saved: the files would break the site." and a list of each file and field to fix.
- If someone saved the site after your pull, from the console or another push, your push is refused with "The site was changed since these files were pulled." Pull again, make your change on the newer files, and push.
- If you pulled a file and then deleted it from the folder, the push removes it from the site.
- From CI, `--onto-latest` saves the folder over the newest version without pulling first. The folder then becomes the whole site, overriding anything saved in the meantime.
- Each push becomes a version with your message on the [Versions](/portal/console/versions/) page. You can undo it there like any other change.

## Other ways in

- **On your own machine**, [develop locally](/portal/developer/develop-locally/). A portal in dev mode picks up the folder every time you save.
- **Before anyone sees it**, make a [preview](/portal/developer/previews/): a portal built from a folder or a version, with fake people only.
- **For an administrator to approve**, propose the change. It waits under [Proposed changes](/portal/console/proposals/) until someone approves it. This is how [coding agents](/portal/developer/agents/) work.
- **From one portal to another**, such as from Test to Production, send a version to [another environment](/portal/sites/environments/).
- **From your own programs**, call the portal's [platform API](/portal/developer/platform-api/), which has an OpenAPI document.
