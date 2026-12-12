---
title: Guides and API description for your IT team
sidebar:
  label: IT guides
---

For the IT team that installs and runs the DMS: which guides come with the product, what each one answers, and how to read the description of the DMS's API.

The pages of this site are for the people who use and administer the DMS in the browser. The work of installing, updating and keeping it running is in the administrator guides that ship with the product, next to its code, and the description of its API is served by the DMS itself. Ask whoever installed your DMS where they are kept.

## The administrator guides

| Guide | What it answers |
| --- | --- |
| **What the installation consists of** | The parts of one installation (the DMS itself, its database, its file store, the search service, the sign-in service of your institution) and how they talk to each other. One installation serves one institution. |
| **Deploying** | The manifests and the two scripts that apply them, how secrets are made and kept, and how to restart after a change. |
| **First start and the first administrator** | What an empty installation needs before anyone can sign in, and how the first administrator is made. |
| **Configuration reference** | Every setting with its default, which part reads it, and what it changes. Settings are read when a part starts, so a change needs a restart. |
| **Backups and what lives where** | What to back up, and in which order (see below). |
| **Upgrades and migrations** | The command that brings the database up to the release, the order in which the parts are updated, and what each release changed in the database. |
| **Health and troubleshooting** | The checks that tell you the state, the metrics, and, for each symptom (sign-in, uploads, background processing, search, integrity checks, signing, Keel), where to look. |
| **The API integration** | What the installation does for other systems: the keys of service accounts, limits on how fast a key may call, the event feed and the signed pushes of events. |

## Backup and restore

Two stores hold everything: the database and the file store. A backup needs both, taken in this order: first the database, then the whole file store. Nothing is ever removed from the file store, so in this order the copy holds every file the database refers to. To restore, put both back from the same point in time (or the file store from a later copy), run the migration command, start the DMS and check that a recently added document opens. The search index is not backed up: it is made again from the database. A file removed by a selection exists only in the backups you keep, so keep them longer than the seven days between the order and the deletion ([Selection](/dms/archive/selection/)).

## Upgrade and roll back

Take a backup first: a migration cannot be undone by the application. Then update the search service when the release changes it, then the DMS itself (the new copy migrates the database while the old one still serves, so every release is written to work with the code that is still running during that moment), then the background service, which waits for the migration before it takes a job. Check by signing in, opening a document and uploading a small file. Rolling back to an earlier release means restoring the backup taken before the upgrade.

## Troubleshooting

Two addresses answer without signing in: one says that the DMS is running, the other that it can reach its database and file store. For each kind of symptom, the troubleshooting guide says what it looks like, what the DMS logs and what to do. Metrics for a monitoring system are served on a port of their own, and a dashboard ships with the product.

## The description of the API

The DMS describes its API in a standard machine-readable form and serves a browsable page of it, without sign-in, when your IT team switches on **API documentation** (the setting is off by default). The browsable page is at `/docs`. Every route, its parameters, its answers and the errors it can give are listed. Developers of other modules read the integrator guide that ships with the product; the administrators who give those modules access read **API integration** under **Administration**, and [The Keel integration](/dms/admin/keel-integration/) explains what Keel calls.
