---
title: Check a site
description: One command tells you whether a site's files, its apps, its permissions and its pages work, and how the pages changed since last time.
---

`portal check` tells you whether a site works before anyone sees it. It checks the files and the apps they name. Then, if you point it at a portal, it renders every page in a browser. Run it until it passes. A coding agent can do exactly the same, and the report is written to drop straight into a pull request.

## Check the files and the apps

```sh
portal check ./portal-config
```

- Every file is checked against its schema. Each problem names the file and the field.
- Every app's manifest is read from the app, the same way the portal reads it when it syncs. Every widget a page places, and its preferences, must exist in the app. If an app can't be reached, the report names it with its address and what it answered, and still checks everything else.
- `--offline` checks only the files and doesn't contact any app.
- Every [logic flow's tests](/portal/sites/flows/#tests) are run, up to 500 in total. Each failing test is reported against its flow, with the reason it failed. Use `--no-flow-tests` to skip them.

## Permission sanity

- A widget that runs in the browser hands its preferences to every visitor. So if one of those preferences looks like a secret, such as an API key, a token or a private key, the check fails. The value is masked in the report. A preference whose name merely suggests a secret gets a warning.
- A grant that can never apply gets a warning. For example:
  - a page or placement that lets everyone view it, inside a site or page that doesn't
  - a person named on a placement who isn't in the page's list of people
- Groups and organizations can share people, so they never trigger a warning.
- When pages are rendered, a page your files make public must open for a visitor who isn't signed in, and a page they restrict must ask that visitor to sign in.

## Types and code

```sh
portal check ./portal-config --types my-app=../my-app/src/portal-types.ts --typecheck ../my-app
```

- `--types` fails when an app's generated types no longer match its manifest. Regenerate them with `portal apps types`.
- `--typecheck` type-checks a project, such as an app's code against its types.

## Check on a portal

```sh
portal check ./portal-config --start --render
portal check ./portal-config --url http://localhost:8080 --yes --render
```

- `--start` runs the check on a throwaway portal of its own, which approves every app. You need Docker and the portal image described in [Develop locally](/portal/developer/develop-locally/#test-against-a-throwaway-portal).
- `--url` runs the check on your [local portal](/portal/developer/develop-locally/). This replaces that portal's site files with yours, so it asks you to confirm with `--yes`.
- The portal syncs your files and checks the things only a running portal can, such as the apps' hook modules. On your own portal, the check also reports apps waiting for [approval](/portal/console/apps/), and any people, groups or organizations your files name that the portal doesn't have.

## Render every page

With `--render`, every page of every site opens in headless Chrome, once for each of the site's languages:

- Each page gets a full-page screenshot. Use `--mask <css selector>` to blank out parts that change on every run, such as a clock.
- Accessibility is checked with axe against WCAG 2.1 AA. Serious and critical problems fail the check. Each problem says whether it's in the portal's own markup or in an app's widget, so you know who should fix it.
- A widget that fails to load fails the check, and in dev mode you also get the reason. The same goes for a widget whose script never ran, or a request to an app that failed.
- `--sign-in <email>` also views the pages as that person, reading the password from standard input. With `--start`, `--sign-in admin` uses the throwaway portal's administrator, who also sees the editing menus.
- `--lighthouse` adds each page's performance score, as seen by a visitor who isn't signed in. The score is advisory unless you set `--min-performance` (0 to 1).
- `--pages <pattern>` checks only some pages, such as `main/servicii`.

## Compare with the previous run

- Each screenshot is compared with the one from the previous run, kept in `.portal-check/baseline`. A page fails if more than half a percent of its pixels changed (set the share with `--max-diff`), or if its size changed.
- When the change was intentional, run again with `--update-baseline`. That run accepts the change and passes. Commit the baseline folder so every change is compared with what was merged.

## The report

- Each run writes `.portal-check/latest`. It holds a `report.md` with one row per page (accessibility, performance, how much it changed, and links to its screenshot and diff), a `report.json`, and the images. The folder is emptied at the start of every run, so if you use `--out`, give it a folder of its own.
- `--summary <file>` appends the report, without links, to a file such as a CI job's summary. Upload `.portal-check/latest` as the job's artifact so reviewers can open the images.
- The check exits with 0 when it passes and 1 when it fails. It exits with 2 when it couldn't run at all: no Chrome, no Docker, a portal it can't reach or that isn't in dev mode, or an option that would do nothing.

A [coding agent](/portal/developer/agents/) runs this same loop, using the skills that teach it how.
