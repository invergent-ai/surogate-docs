---
title: Build an app
description: Start an app from a working one, check what the portal sends it, send events, and type its code against its manifest.
---

A portal app is your own program. It serves a manifest and widgets, plus events and hooks if it needs them. [Apps on a page](/portal/developer/apps/) describes what the portal expects from an app. This page shows you how to build one with the portal's developer kit: a starter app, and a library, `@invergent/portal-app-sdk`, that handles the checks for you.

## Start from a working app

```sh
npm create portal-app my-app -- --name "My app"
cd my-app
bun install
bun test
```

The folder must be new or empty. The app's id is the folder's name, unless you pass `--id`. Either way it uses lower-case letters, digits and hyphens, and starts with a letter.

Here's what you get:

- `portal-app.json`, the manifest: a **Greeting** widget rendered by the app's server, a **Counter** widget that runs in the browser, a `user.validate` hook, one event the app sends and two it receives;
- `server.ts`, which serves the manifest, the greeting, the counter's script and the hook, and receives the `welcome` event;
- `src/widget.ts`, the counter, written as a web component;
- `hooks/validate.wat`, the hook's source, and `hooks/validate.wasm`, built from it (`bun run build:hook`);
- `src/portal-types.ts`, the types of the manifest's preferences and events;
- `portal-config/apps/<id>.yaml`, the file that adds the app to the site's files;
- a set of tests.

To see it running on a portal:

1. Start it with the tenant's **Issuer** and **Keys**, which you'll find on the console's [Apps](/portal/console/apps/#for-the-apps-developers) page. The app's README explains how.
2. Copy `portal-config/apps/<id>.yaml` into the site's files, under `apps/`, and set the address where the app serves its manifest. Place its widgets on a page.
3. Sync, then [approve](/portal/console/apps/) the app in the console.

On your own machine, [Develop locally](/portal/developer/develop-locally/) handles step 2 and the sync in step 3 for you, and repeats them on every change.

## Check what the portal sends

Every request the portal sends to your app carries a token. Check it before you trust the body:

```ts
import { PortalRequestError, portalVerifier } from "@invergent/portal-app-sdk/server";

const portal = portalVerifier({
  app: "my-app",
  issuer: "urn:surogate-portal:tenant:…", // from the console's Apps page
  jwksUrl: "https://portal.example.ro/_portal/.well-known/jwks.json",
});

// A widget the app's server renders
const { claims, json } = await portal.verify(request, { kind: "fragment" });

// An event to one of the app's receivers
const event = await portal.verify(request, { kind: "event", receiver: "welcome" });
```

- `verify` takes the request as it arrived, or its headers and exact body. It checks the portal's signature, the token's type, the tenant, the app and its lifetime, and confirms that the token signs this exact body. For an event, it also checks the receiver and the delivery's id.
- On success it returns the token's `claims` and the body as `json`. Otherwise it throws `PortalRequestError`, whose `reason` says what didn't match. Answer with `401`.
- The issuer and the address of the keys come from the app's own configuration, never from the request. If several tenants use the app, give `issuer` a list, or a function that decides.
- Create one verifier and reuse it. It keeps the portal's keys for a few minutes, and fetches them again when the portal starts using a new one.
- An event can arrive more than once. `claims.delivery` stays the same on every try, so skip any delivery you've already handled.

The library runs on Bun, Node 20 and later, Deno and edge workers.

### Webhooks for any service

Any service that receives events at a [webhook](/portal/console/events/#webhooks) checks them with the webhook's secret:

```ts
import { verifyWebhook } from "@invergent/portal-app-sdk/server";

const { id, json } = await verifyWebhook({ secret, headers: request.headers, body: await request.text() });
```

It refuses a body that isn't the one that was signed, and a delivery timestamped more than five minutes away from now.

## Send events from the app's server

```ts
import { PortalClient, PublishError } from "@invergent/portal-app-sdk/server";

const portal = new PortalClient({
  portalUrl: "https://portal.example.ro",
  clientId,
  clientSecret,
  scope: "events act-as",
});

await portal.publishEvent({
  app: "my-app",
  event: "deal.won",
  payload: { id: "D-17" },
  actingPerson: "ana@example.ro",
});
```

- The client belongs to a [service account](/portal/console/service-accounts/) that has **Publish events**, with the app ticked under **Publish events as**. `actingPerson` also needs **Act for a person**.
- `portalUrl` is an address of the tenant the events are for.
- The client keeps its token and asks for a new one before it expires.
- If the portal refuses, `publishEvent` throws `PublishError` with the portal's `code`. For example, you get `event_not_declared` for an event the manifest doesn't declare, or declares as sent from the browser.

## Write a web component

```ts
import { type PortalEvent, PortalElement } from "@invergent/portal-app-sdk/browser";
import type { Preferences } from "./portal-types.ts";

class Counter extends PortalElement<Preferences["counter"]> {
  render() {
    const step = this.props?.preferences.step ?? 1;
    // … draw the widget, then, when something happens:
    this.emit("counted", { count: step });
  }

  onPortalEvent(event: PortalEvent) {
    if (event.receiver === "reset") {
      // … check event.payload before using it
    }
  }
}

customElements.define("my-app-counter", Counter);
```

- `this.props` holds what the portal rendered into the widget: its placement, preferences, mode, window state, language and, if the app is allowed to see them, the person.
- `this.emit` sends one of the app's browser events. It only goes where an administrator has [wired](/portal/console/events/) it. If nothing on the page is wired to it, it goes nowhere.
- `onPortalEvent` receives the events wired to the widget. Any script on the page could send one, so check what it says before acting on it.
- `propsOf`, `emit` and `onEvent` do the same for any element, without the base class.

Style the widget with the colours and fonts the page sets from the site's design, such as `var(--foreground)`, `var(--primary)` and `var(--font-body)`. That way it matches whichever site it's placed on. See [Give a site its look](/portal/developer/design/#for-apps).

## Let the person pick a DMS document

On a portal connected to [the DMS](/portal/sites/documents/), a widget can let the person pick any document the DMS lets them see:

```ts
import { pickDocument } from "@invergent/portal-app-sdk/browser";

const picked = await pickDocument({ folder: "5d8e2c1a-1b2c-4d3e-8f90-112233445566" });
if (picked) {
  // picked.id, picked.title, picked.versionId, picked.filename, picked.download …
}
```

- A dialog shows the person's DMS folders, the documents in the folder they open (50 at a time), and a search box for the DMS. The portal reads everything as the person, so they only see what the DMS lets them see.
- `folder` opens the dialog on that folder. Without it, the dialog starts at the folder tree.
- `pickDocument` resolves with the picked document, or with `null` if the person closes the dialog. Opening another picker closes the first one, which resolves with `null`.
- `picked.download` downloads the file through the portal. It works in the person's browser, not from the app's server. `picked.href` opens the document in the DMS.
- The dialog uses the page's language, Romanian or English. Its class is `portal-picker`, so the site's styles can target it.

## Form fields and options

An app can extend the portal's forms in two ways: with a field type it draws itself, such as a signature pad, and with option lists for a form's selects, read from the app's backend. Declare both in the manifest:

```json
"forms": {
  "fields": {
    "signature": {
      "title": { "ro": "Semnătură", "en": "Signature" },
      "module": "/forms/signature.js",
      "tag": "crm-signature",
      "value": { "type": "string", "maxLength": 20000 }
    }
  },
  "options": {
    "counties": { "title": "Counties", "url": "/options/counties", "timeoutMs": 3000 }
  }
}
```

**A field** is a web component served from the app's own origin. The form draws its tag and sets its `value` property to whatever has been entered so far. When the person changes it, the element dispatches a `change` event with `detail: { value }`. Depending on what `value` declares, the value is text (`maxLength`, 10,000 unless you set it), a number (`minimum`, `maximum`) or `true`/`false`. The portal refuses anything else when the form is sent.

**Options** are requested from the app's server by the portal, never by the browser. The portal POSTs `{ tenant, site, locale, form, field, person? }`, signed as a `portal-options+jwt` token. Check it with `verify(request, { kind: "options" })`. The claims name the site, the form and the field, and `sub` names the person if the app may see them. Answer with `{ "options": [{ "label": "Iași", "value": "is" }] }`: 1 to 500 options, each label and value 1 to 200 characters, with no value repeated. The portal keeps the answer for a minute for the same person and field. When the form is sent, the person's choice is checked against the list the portal fetched.

Until the app is approved, forms that use its fields or options aren't offered. Forms place them in their own file: see [Forms](/portal/sites/forms/#fields-from-apps).

## Actions

An app can add actions to the portal's action lists, run by the app's server, such as sending an SMS. Declare each action with what it takes and what it returns:

```json
"actions": {
  "send": {
    "title": { "ro": "Trimite SMS", "en": "Send an SMS" },
    "inputs": {
      "type": "object",
      "properties": { "to": { "type": "string", "maxLength": 20 }, "text": { "type": "string" } },
      "required": ["to", "text"]
    },
    "outputs": { "type": "object", "properties": { "id": { "type": "string" } } },
    "url": "/actions/send",
    "timeoutMs": 5000,
    "connector": "gateway"
  }
}
```

The portal POSTs `{ call, tenant, site, locale, action, depth, inputs, person?, credentials? }` to the action's URL, signed as a `portal-action+jwt` token. Check it with `verify(request, { kind: "action", action: "send" })`. It refuses a token meant for another action, and refuses the same call a second time. It remembers calls inside its own process, so if the app runs as several copies, give the verifier a shared `seen` store. Answer with `{ "outputs": { "id": "m-1" } }`, shaped as the outputs declare, within the timeout (at most 10 seconds) and within 256 KB. Inputs and outputs are flat: text, numbers and yes or no, but no lists. `person` is included when the app may see the person, without their portal fields.

A site's action lists call it with `appAction`: see [Actions](/portal/sites/actions/#app-actions).

## Connector types

If an action needs an account at another service, such as an SMS gateway's key, it names one of the app's connector types:

```json
"connectors": {
  "gateway": { "title": "SMS gateway", "fields": ["apiKey", "sender"] }
}
```

An administrator creates a connector of that type and fills in its fields in the console. Every call to an action that names the type receives them as `credentials`. They're only ever sent to your app, over https unless your app runs on the same machine, and only while the connector still names your app and type at the same address.

## Start jobs

The events your server publishes (those without `browser: true`) can start a site's [jobs](/portal/sites/jobs/#when-an-app-sends-an-event). Publish them as shown in [Send events from the app's server](#send-events-from-the-apps-server). Each event starts every job waiting for it, once. If you publish an event while answering an action call, pass along the call's `depth` (`publishEvent({ ..., depth })`). Then, if a job calls your action, and your action sends the event that starts the same job again, the loop stops after three rounds instead of running forever.

## Types from the manifest

`src/portal-types.ts` gives each widget's preferences, each event's payload and the person their own types, so your editor and compiler keep the code in line with the manifest. A field that is required, or has a default, is never missing.

After you change the manifest and sync, write the types again from what the portal accepted:

```sh
portal apps types my-app --out src/portal-types.ts
```

This needs a token that can read the tenant.
