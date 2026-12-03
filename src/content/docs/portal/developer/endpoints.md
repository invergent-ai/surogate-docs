---
title: API endpoints
description: The file of an API endpoint, its parameters, access, answers and private endpoints, and how an action list calls one.
---

This is the configuration behind [API endpoints](/portal/sites/endpoints/). That page explains what an endpoint is, who may call it, and what administrators see of its calls in the console.

## Write an endpoint

Each endpoint is its own file, `endpoints/<id>.yaml` (see [An endpoint's file](#an-endpoints-file)). The example below is called at `https://<your portal>/_portal/endpoints/requests/count?status=new`.

- `path` is lower-case words joined by `/`. `method` is GET, POST, PUT, PATCH or DELETE. Two endpoints can share a path as long as their methods differ.
- `description` tells people in the console what the endpoint is for.

## An endpoint's file

In `endpoints/<id>.yaml`, here `endpoints/requests-count.yaml`:

```yaml
path: /requests/count
method: GET
access: public
parameters:
  status: { type: text, required: true, max: 40 }
actions:
  - type: findRecords
    model: requests
    where: { status: params.status }
    into: found
  - type: respond
    body: '{"count": size(vars.found)}'
onError:
  - type: respond
    status: 400
    body: '{"error": error.message}'
```

- `path` and `method`: where and how it's called.
- `access`: who may call it: `public`, `signed-in`, `token` or `private` (see [Who may call it](#who-may-call-it)).
- `parameters`: what a call passes in, each with its `type`, plus `required` or `max` where they apply.
- `actions`: the list it runs. `respond` sends the answer.
- `onError`: what runs if the list fails.

## Parameters

`parameters` names what a call passes in, each with its `type`:

| Type | A value such as |
|---|---|
| `text` | `new` (at most `max` characters, 1000 when left out) |
| `number` | `12.5` |
| `integer` | `12` |
| `boolean` | `true` |
| `date` | `2026-11-10` |
| `uuid` | a record's id |
| `json` | any JSON |

A GET or DELETE call passes them in the address; the other methods pass them in a JSON body. The call is refused with 400, before anything runs, if it includes a parameter the endpoint doesn't take, gives one twice, gives one of the wrong type, or leaves out a required one. A parameter that isn't given is `null`.

## Its actions and its answer

The actions can read `params`, the caller as `user`, `vars` and `values`, and can call [flows](/portal/sites/flows/). The `respond` action sends the answer:

- `body` sends JSON, with `status` (200 by default);
- `kind: text` sends the body as text;
- `kind: redirect` with `to` sends the caller to a page of the site, or to an address listed in `redirects`.

Nothing after `respond` runs. Without a `respond`, the answer is empty (204). If the list fails, `onError` runs and can read `error.message`. If `onError` doesn't send an answer either, the caller gets a 500 with the action's error message.

## Who may call it

- `public`: anyone. Visitors can call it 60 times a minute from one address.
- `signed-in`: a person signed in to the portal, or a program with a token that holds **Call the portal's API endpoints**.
- `token`: only a program with such a token.
- `private`: only the portal's own actions. See [Private endpoints](#private-endpoints).

A `signed-in` or `token` endpoint can also set `roles: [admin_platforma, user_dsp]`, a list of role codes. Then only someone who holds one of them, or an administrator, may call it. A program holds a role through its service account.

## Keep answers, and other sites

`cache: { seconds: 60 }` keeps a public GET endpoint's answer for that long and serves it to everyone. Because of that, the answer is always worked out as a visitor would see it. Any change to the portal's files clears it.

`cors: { origins: ["https://app.example.ro"] }` lets pages on those sites call the endpoint from the browser. A public endpoint may name `"*"`.

## Private endpoints

A private endpoint holds work that the portal's forms, flows, jobs and other endpoints share. Nobody outside the portal can call it (see [A private endpoint](#a-private-endpoint)): asked from outside, it answers as if it didn't exist. It doesn't take `cors`, `cache` or `redirects`.

An action list calls it, or any other endpoint of the portal, with `callEndpoint`:

- **What it is given:** `params` passes the endpoint's parameters, each of the right type. The portal checks them when the files are published.
- **What comes back:** `vars.saved` holds `status` and `body`, plus `location` for a redirect. An answer outside 200 to 299 that isn't listed in `okStatus` fails the action, but the answer is still kept for `onError`.
- **As whom:** the endpoint runs on the same site, as the same person the calling list runs as, or as a visitor. A `signed-in` endpoint needs a person, so a job that calls one needs `runAs`. A `token` endpoint is never called this way, and an administrator seeing the portal as someone else can't call any endpoint for them.

If the caller handles a failed call itself, with `okStatus` or `onError`, no job hears about that failure.

## A private endpoint

In `endpoints/<id>.yaml`:

```yaml
path: /requests/save
method: POST
access: private
parameters:
  status: { type: text, required: true }
actions:
  - { type: createRecord, model: requests, values: { status: params.status }, into: made }
  - { type: respond, status: 201, body: '{"id": vars.made.id}' }
```

- `access: private`: only the portal's own actions can call it.

## Call an endpoint from an action list

In a form's `actions`, a flow, a job or another endpoint:

```yaml
- type: callEndpoint
  endpoint: save
  params: { status: '"new"' }
  okStatus: [409]
  into: saved
```

- `endpoint`: the endpoint to call.
- `params`: its parameters, each an expression.
- `okStatus`: answers outside 200 to 299 that shouldn't count as failures.
- `into`: where the answer is kept, as `vars.<into>`.

## Its calls

A call's log only records its errors, unless the endpoint has `debug: true`. The answer itself is never kept.
