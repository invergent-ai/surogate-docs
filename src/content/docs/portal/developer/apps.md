---
title: Apps on a page
description: An app's file, a widget's placement in a page's file, and the manifest, events and hooks an app serves.
---

This page is the configuration behind [Apps on a page](/portal/sites/apps/), plus everything the portal expects from an app. For what people see and how an administrator approves an app, read that page and the console's [Apps](/portal/console/apps/) page.

## Name an app

Each app has a file in `apps/`, named after its id. It holds the app's `id`, its `name` and the address of its manifest. See [An app's file](#an-apps-file).

The address is `http:` or `https:`, without a user name or password. Keep in mind that whoever can change the site's files decides which addresses the portal reads, including addresses inside your network.

## Place a widget

A placement names the app and the widget, and can set the widget's preferences. See [A widget on a page](#a-widget-on-a-page).

- You can leave out `widget` when the app has only one.
- `preferences` are checked against what the widget accepts. If a value doesn't fit, the sync is refused, naming the file and the field.
- A placement's `id` must be unique on its page, in lower-case letters, digits and hyphens. It appears in the page's address when someone changes the widget's mode or window state.

## Build an app

This section covers what the portal expects from an app. If you'd rather start from a working app, with a library that does the checks below for you, see [Build an app](/portal/developer/build-an-app/).

The app serves its manifest as JSON:

```json
{
  "id": "hello",
  "name": "Hello",
  "version": "1.0.0",
  "permissions": ["person"],
  "widgets": {
    "greeting": {
      "title": { "ro": "Salut", "en": "Greeting" },
      "render": { "fragment": { "url": "/fragment", "timeoutMs": 2000 } },
      "modes": ["view", "help"],
      "windowStates": ["normal", "maximized", "minimized"],
      "preferences": {
        "type": "object",
        "properties": {
          "greeting": { "type": "string", "title": "Greeting", "default": "Hello", "maxLength": 40 }
        },
        "required": ["greeting"]
      }
    },
    "clock": {
      "title": "Clock",
      "render": {
        "component": { "module": "https://cdn.example.ro/clock.js", "tag": "hello-clock" }
      }
    }
  }
}
```

- `id` is the app's id, as in `apps/<id>.yaml`.
- `version` changes with each release. A version that asks to know more about people waits for a new approval.
- `permissions` is what the app needs to know about the person: `person` (id and name), `person.email`, `person.fields` (profile fields) and `person.roles` (portal roles, such as administrator). The last three also need `person`. Ask only for what the app actually uses.
- Addresses in the manifest can be relative to the manifest's own address.
- The manifest can be at most 256 KB, and must be served directly, without a redirect.
- A new manifest can block syncs for the sites that use the app. Adding a second widget breaks placements that leave out `widget`. Adding a required preference with no default breaks placements that don't set it. The sync is refused until the site's files name the widget or give the value, and meanwhile the pages stay as they were.

### Two kinds of widget

A **fragment** is HTML that the app's server makes. For each placement, the portal sends a `POST` with JSON to the widget's `url` and puts the answer into the page.

- The `url` must be on the same origin as the manifest, because the portal's server calls it, often from inside the same network.
- The app must answer within `timeoutMs`: 100 to 10000 ms, 3000 by default. A widget that answers late or with an error shows **This section is not available right now.**, and the rest of the page still shows.
- The answer is HTML, at most 1 MB. Scripts in it don't run: the portal's pages allow scripts only from the portal itself and from approved apps' modules.

The body tells the app:

| Field | What it is |
|---|---|
| `tenant`, `site`, `locale` | where the page is and its language |
| `page.path` | the page's path |
| `placement` | `id`, `widget`, `preferences`, `mode`, `windowState` |
| `person` | only what the app's approval allows, and only when someone is signed in |
| `portal` | `issuer` and `jwks`: a hint for a developer setting the app up, never what the app checks against |

The request comes with an `Authorization: Bearer` token signed by the portal (ES256). The app should trust the body only after checking the token against two values from its own configuration: the tenant's **issuer** and **keys** address, shown on the console's [Apps](/portal/console/apps/#for-the-apps-developers) page. Never take them from the body, because anyone who can reach the app could send a body naming their own keys. The portal's keys serve all its tenants, so the issuer is what tells one tenant's request from another's.

- `iss` is the tenant's issuer, `typ` is `portal-request+jwt` and `aud` is `app:<id>`. It is valid for 60 seconds.
- `placement`, `widget`, `mode`, `windowState`, `site` and `page` repeat the body's values.
- `bsha` is the SHA-256 of the exact body bytes, base64url. Compare it with the body you received.
- `sub` is the person's id, when the person is sent.

`portalVerifier` in the [developer kit](/portal/developer/build-an-app/#check-what-the-portal-sends) checks all of this for you.

A **component** is a [web component](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) that runs in the visitor's browser.

- `module` is an absolute `https:` address (`http:` only for `localhost`). The page loads it once, as a JavaScript module.
- `tag` is the custom element's name, which must contain a hyphen.
- The page renders `<tag data-portal-placement="…">` with a `<script type="application/json" data-portal-props>` inside it. The props are `placement`, `widget`, `preferences`, `mode`, `windowState`, `locale` and, when allowed, `person`.

### Preferences a widget accepts

`preferences` describes them, using a small subset of JSON Schema:

- `type: object` with up to 30 `properties`, each a `string`, `number`, `integer` or `boolean`;
- each with a `title` (text, or `{ ro, en }`), and optionally a `description` and a `default`;
- `enum` for a choice of strings (1 to 50), `maxLength` for text (1 to 2000, 500 by default), `minimum` and `maximum` for numbers;
- `required`, the properties that must have a value.

Nesting, lists, `pattern` and `format` aren't supported.

### Modes and window states

A widget can be shown in different **modes**:

- `view`: the widget itself, for everyone.
- `edit`: for people who can edit the page. If the widget lists `edit` in `modes`, the portal asks the app for its own form. Otherwise, the portal shows a form built from the widget's preferences.
- `help`: for people who can edit the page, if the widget lists `help`.

Anyone who sees a widget can also switch its **window states**: `normal`, `maximized` (it fills the page) or `minimized` (only its title shows). A widget allows all three unless it lists fewer in `windowStates`. Its `modes` are just `view` unless it lists more. Anyone who maximized or minimized a widget can restore it.

The mode and window state go in the page's address, per placement, such as `?p_welcome_mode=help` or `?p_clock_state=maximized`. The app receives them in `placement.mode` and `placement.windowState`.

## Events

An app can send events and receive them. An administrator wires an event to an app that receives it on the console's [Events](/portal/console/events/) page, and the portal checks that the two fit.

### Declare them

The manifest's `events` lists what the app **emits** and what it **receives**, each with the fields it carries:

```json
"events": {
  "emits": {
    "deal.won": {
      "title": { "ro": "Contract câștigat", "en": "Deal won" },
      "schema": { "type": "object", "properties": { "id": { "type": "string" } }, "required": ["id"] }
    }
  },
  "receives": {
    "welcome": {
      "schema": { "type": "object", "properties": { "id": { "type": "string" } }, "required": ["id"] },
      "webhook": { "url": "/events/welcome" }
    },
    "zone.set": {
      "schema": { "type": "object", "properties": { "zone": { "type": "string" } } },
      "browser": true
    }
  }
}
```

- A name is lower-case words joined by dots or hyphens, such as `deal.won`. An app can declare at most 50 in each direction.
- `schema` takes the same fields as a widget's preferences, without `default`. `title` is optional. An event can be at most 32 KB.
- An emitted event with `browser: true` is sent by the app's components on the page. Without it, the app's server sends it.
- A receiver takes events at its `webhook` (on the manifest's own origin), in its components on the page with `browser: true`, or both.

A receiver **fits** an event when every event of that kind gives it what it needs:

- every field the receiver requires, the event requires too;
- a field they share has the same type in both, and a whole number fits a number;
- if the receiver has a list of values (`enum`), the event has one too, with no extra values;
- the receiver's `maxLength`, `minimum` and `maximum` are no stricter than the event's.

The receiver also has to be able to get the event. An event from the app's server reaches a receiver's `webhook`, and one from its components reaches receivers with `browser: true`. The console offers only receivers that fit and can get the event.

A receiver gets only the fields it declares.

The portal sends events of its own: `portal/user.created`, `portal/user.updated`, `portal/user.erased`, `portal/user.signed_in`, `portal/config.activated`, `portal/app.approved` and `portal/app.revoked`. It also passes on what happens in [Keel](/portal/sites/keel/#when-something-happens-in-keel): `portal/keel.case.opened`, `portal/keel.case.stage_entered`, `portal/keel.case.closed`, `portal/keel.case.reopened`, `portal/keel.process.started`, `portal/keel.process.ended` and `portal/keel.process.cancelled`. And it passes on what happens to [documents in the DMS](/portal/sites/documents/#when-something-happens-in-the-dms): `portal/dms.document.created`, `portal/dms.document.version`, `portal/dms.document.state`, `portal/dms.document.moved`, `portal/dms.document.updated` and `portal/dms.document.deleted`. The first four carry `{ id }` and are about that person. An app approved to know who the person is also gets the person with them. The app id `portal` is reserved, so no app can use it.

### Send an event from the app's server

The app's server sends events with a token from an OAuth client of a [service account](/portal/console/service-accounts/). The client needs the **Publish events** scope, with the app ticked under **Publish events as**. A server can send only events declared without `browser: true`, and no client can send the portal's own events.

```http
POST /_portal/api/events
Authorization: Bearer <token>
Content-Type: application/json

{ "app": "crm", "event": "deal.won", "payload": { "id": "D-17" } }
```

If the event is about a person, name them in the `X-Portal-Acting-Person` header, by id or email. The client then also needs **Act for a person**. When that person is erased, the events about them are erased too.

The portal answers `202` once it has saved the event. It then delivers it to every app wired to it and every webhook that takes it, retrying for up to a day if a receiver fails.

### Take events at a webhook

The portal sends a `POST` with JSON to the receiver's `webhook`:

| Field | What it is |
| --- | --- |
| `id` | the delivery's id, the same on every try, so you can drop repeats |
| `eventId` | the event's id, as the portal gave it to the sender, and the same for every receiver |
| `type` | the event, such as `portal/user.created` |
| `receiver`, `tenant`, `occurredAt` | which receiver, which tenant, and when it happened |
| `payload` | the fields the receiver declares |
| `person` | only as far as the app's approval allows, and only for an event about a person |

The request comes with an `Authorization: Bearer` token of type `portal-event+jwt`. Check it the same way as a fragment's token: against the tenant's issuer and keys from the app's own configuration, with `aud` `app:<id>`, and `bsha` the SHA-256 of the exact body.

Answer with a `2xx` within the timeout (`timeoutMs`, 3000 by default). Anything else is retried after 1 minute, 5 minutes, 30 minutes, then 2, 6, 12 and 24 hours. A `410` stops the retries at once. Events can arrive more than once and in any order, so make your receiver tolerant of both. If the receiver's manifest changes before an event goes out, the event is sent only if the receiver still takes it.

### Events between components

On a page where a wire joins two components (both declared with `browser: true`), a component sends an event like this:

```js
this.dispatchEvent(new CustomEvent("portal:emit", {
  bubbles: true,
  composed: true,
  detail: { event: "zone.changed", payload: { zone: "Europe/London" } },
}));
```

The portal checks the payload and sends `portal:event` to each placement of the wired app on the page, with `detail: { type, receiver, source, payload }`. The sender doesn't get its own event. Events in the browser carry no person and never reach a server. Any script on the page could send one, so treat them as input you check, never as proof of anything.

### Webhooks for any service

Services that aren't apps receive events at a [webhook](/portal/console/events/#webhooks) that an administrator adds. Each request carries `webhook-id`, `webhook-timestamp` and `webhook-signature`, following [Standard Webhooks](https://www.standardwebhooks.com/). The signature is `v1,` followed by the base64 HMAC-SHA256 of `<webhook-id>.<webhook-timestamp>.<body>`, keyed with the base64-decoded part of the secret after `whsec_`. Standard Webhooks libraries check it for you.

## Hooks

An app can run small checks and changes on the portal's own server, in a sandbox, at these **hook points**:

| Hook point | Runs when |
| --- | --- |
| `user.validate` | someone creates or changes a person on the console or through the API, to refuse the change |
| `user.transform` | the same, to change the person before they are saved |
| `preferences.validate` | an editor saves the preferences of one of the app's widgets |

```json
"hooks": {
  "user.validate": { "module": "/hooks/names.wasm", "export": "validate" }
}
```

- `module` is a WebAssembly module on the manifest's own origin, and `export` is the function to call.
- `timeoutMs` is how long the hook may take: 10 to 1000 ms, 100 by default.
- `onError` is what happens when the hook fails. `refuse` (the default) refuses the change, and `allow` lets it through.
- A hook about people needs the `person` permission. It sees a person's email only with `person.email`, and their fields only with `person.fields`.

Hooks run only for apps an administrator has [approved](/portal/console/apps/), and the approval covers the hook points. Approval trusts whatever code the app's address serves, which may change with each sync. No hooks run when a person is disabled, or for people added by a provisioning system, a directory or a sign-in provider.

### What a hook gets and answers

Each call takes JSON in and gives JSON back:

- **Validate hooks** get `{ tenant, operation, user }` (or, for preferences, `{ tenant, site, page, placement, widget, preferences }`). They answer `{ "problems": [{ "field": "name", "message": "A name cannot hold <." }] }`, or `{}` when all is well. The portal shows each message on the field it names: `name`, `email`, one of the portal's own fields by its key, or a preference's key. Any other message shows above the form.
- **Transform hooks** get the same input and answer `{ "user": { "name": "…", "fields": { … } } }`. They can change the name, and the fields only with `person.fields`. A field set to `null` is removed. The email and roles never change.

Transforms run first, one app after another, and then every validate hook runs on the result. A request spends at most two seconds on hooks. A hook that fails three times in a row is skipped for a minute, then tried again.

### Build a hook

You can use any language that compiles to WebAssembly, such as Rust, AssemblyScript, Zig or C. The module:

- is on the manifest's own origin;
- imports its memory from the portal as `env.memory`, with a maximum of at most 256 pages (16 MiB), and imports nothing else. Each call's memory starts at the size the module declares, so declare enough for its data and stack;
- has no memory or start function of its own, and at most one small table;
- exports `alloc(len) → ptr`, which the portal calls to get room for the input;
- exports each hook function as `(ptr, len) → i64`. The portal writes the input JSON at `ptr`, and the function returns where its own JSON output is, as `ptr << 32 | len`. The output can be at most 64 KB.

Each call runs in a fresh instance with fresh memory, in a separate process that the portal stops when time is up. The portal reads the module when the site's files are synced and keeps that copy, so a new version of the module takes effect at the next sync.

Typical build settings: in Rust or C, link with the memory imported and capped at 16 MiB (`--import-memory`, `--max-memory=16777216`) and a small stack. In AssemblyScript, use `--importMemory --maximumMemory 256 --runtime stub --use abort=`, so the module imports nothing but the memory.

## An app's file

Each app has a file in `apps/`, named after its id, such as `apps/hello.yaml`:

```yaml
id: hello
name: Hello
manifest: { url: http://hello.apps.svc:8090/portal-app.json }
```

- `id`: the app's id, the same as in the file's name and in the manifest.
- `name`: what the console calls the app.
- `manifest`: the address of the app's manifest, `http:` or `https:`, with no user name or password.

## A widget on a page

In a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: welcome
      app: hello
      widget: greeting
      preferences: { greeting: Bun venit }
    - { id: clock, app: hello, widget: clock }
```

- `id`: the placement's id, unique on the page.
- `app` and `widget`: the app, and the widget from its manifest. You can leave out `widget` when the app has only one.
- `preferences`: values for what the widget accepts.
