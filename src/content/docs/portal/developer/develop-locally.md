---
title: Develop locally
description: Run the portal on your own machine, see every change to a site or an app at once, and test against a throwaway portal.
---

You can build a customer's portal on your own machine before anything reaches a shared environment. The portal starts in a few seconds in Docker, one command keeps it in step with your files, and any open page reloads when its files change. Your tests can even start a portal of their own.

## Start the portal

You need Docker and Bun. In the portal's repository:

```sh
bun deploy/local/up.ts
```

- The first run creates the portal's secrets and an administrator, and saves them in `deploy/local/.env`. That file is never committed.
- It prints the console's address, the administrator's email, and the line to paste into your terminal for `portal dev`.
- The portal is ready about two seconds after it starts. The first run also builds it, so that one takes longer.
- If you need other ports, set them in `deploy/local/.env` before the first run. The repository's README lists them.

To stop it, run `bun deploy/local/down.ts`. Add `--wipe` (`bun deploy/local/down.ts --wipe`) to also remove its data and the secrets it made. The ports you set are kept, and the next start gives you a fresh portal.

This portal runs in **dev mode**: it reads your files directly, its pages reload when they change, and it only answers on your machine. Dev mode is for your own machine alone. A real install never runs in it.

The apps you're building run on your machine too. The portal and your browser both reach them at `http://localhost:<port>`, so use that address in the site's files. `create-portal-app` already does.

## Keep it in step with your files

```sh
portal dev ./portal-config --watch ../my-app --types my-app=../my-app/src/portal-types.ts
```

- `portal dev` sends the folder's files to the portal, then creates any sites that are missing. The first site goes at `/` if nothing else is there, and the others at `/<site>`.
- It tells you whether the portal accepted the files, or which file and field to fix. Files the portal refuses never replace a version that works.
- Then it watches the folder and each `--watch` folder. Every time you save, it sends the files again and the open pages reload. A quick burst of saves is sent only once.
- A change in an app's folder brings in the app's new manifest and hook modules. A rebuilt hook takes effect a few seconds later.
- `--types` rewrites an app's types after each change, so your editor checks your code against what the portal accepted.
- `--once` sends the files once and stops, which is handy in a script.
- Press Ctrl-C to stop.

A new app made with [`create-portal-app`](/portal/developer/build-an-app/#start-from-a-working-app) comes with a `portal-config` folder holding a small site that shows its two widgets. That's a good place to start:

```sh
portal dev ./portal-config --watch . --types my-app=src/portal-types.ts
```

Then [approve](/portal/console/apps/) the app in the console (you only do this once) and open the portal's address.

## Test against a throwaway portal

`@invergent/portal-testing` starts a portal just for your tests, with your config and the people you name, and removes it afterwards.

```ts
import { startPortal } from "@invergent/portal-testing";

const portal = await startPortal({
  config: "./portal-config",
  seed: { users: [{ email: "ana@example.ro", name: "Ana Pop", password: "a long enough password" }] },
});

const page = await fetch(`${portal.url}/`);
const people = await portal.request("GET", "/_portal/api/tenant/users");

await portal.stop();
```

- It needs Docker and takes about ten seconds to start.
- It runs the portal image your setup names. Until the portal's images are published, build one with `bun deploy/local/up.ts` in the portal's repository and name it as the package's README explains.
- `portal.url` is its address, `portal.token` is a token for its administrator, and `portal.request` calls the portal with that token.
- `portal.upload(files)` changes its config in the middle of a test.
- It can reach apps your tests run on `localhost`.
- If a test run gets killed, `pruneTestPortals()` cleans up whatever it left behind.

Before you push, [check the site](/portal/developer/check-a-site/). The same kind of portal renders every page and checks it.
