---
title: The Keel API
sidebar:
  label: API
---

Keel has a REST API. The builder and the business app use it for everything they do, and another system can call the same routes: a core banking system that starts a case, a web form, a reporting job that reads the project's events. The API is described by an OpenAPI document that Keel writes from its own code, so the description always matches the version you run.

This page is for the people who build such an integration. To make the key it signs in with, see [Service keys](/keel/builder/settings/#service-keys).

## Read the description

The running API serves its description without a sign-in:

| Address | What it is |
|---|---|
| `/openapi.json` | The OpenAPI document, as JSON: every route, its parameters, the bodies it takes and the answers it gives. Any OpenAPI tool can read it, for example to generate a client in the language you work in. |
| `/docs` | A page that lists the routes and lets you read their parameters and answers. |
| `/redoc` | The same description, laid out as a reference. |

![The page at /docs: the API's notes on errors, service keys and versions, then the list of routes, each with its method, its path and its name.](../../../../assets/screenshots/keel-reference-api-docs.png)

Both pages load their viewer from a public network address. On a network with no access to the Internet, they may stay empty: open `/openapi.json` in a viewer you have instead.

Your administrator can also write the document to a file without a running Keel, with `python -m keel openapi`. The command needs no settings and connects to nothing. `python -m keel api-reference` writes the same description as a Markdown reference, one section for each area.

Keel's own apps use a client generated from this document, so a route an app calls is in the document.

## Who may call

Every route takes the header `Authorization: Bearer <token>`. What the token is depends on the caller:

| Caller | Token | Routes |
|---|---|---|
| **Another system** | A **service key**, which starts with `keel_`, made for one project by its owner. | The project's own routes, as the project's system. It cannot read another project's cases, and it is refused on the routes made for people. |
| **A person** | The token they get by signing in to the business app, where your organisation signs people in. | The project's routes, as a member of its staff. |
| **A builder** | The token they get by signing in to the builder. | The routes under `/api/build/`, with the role the project gives them. |

A call with no token, an unknown key or a revoked key is refused with 401 `unauthenticated`. The two routes `GET /api/projects` and `GET /api/projects/{project}/me` are for people: they answer 403 `forbidden` to any service key.

## The version in the address

Every route answers at two addresses: `/api/<route>` and `/api/v1/<route>`. Both reach the same route. Write the `/api/v1/` form in an integration: it keeps its meaning. When a later version makes an incompatible change, it arrives as `/api/v2/` beside it, and version 1 goes on answering until it is deprecated.

Every answer under `/api/` carries the header `Keel-Api-Version`. A route that is going away is announced first: for at least six months its answers carry the headers `Deprecation` and `Sunset` (the first day it may be gone), and `Link` with `rel="successor-version"` when something replaces it. The document marks it `deprecated`.

A new route, a new optional parameter, a new field in an answer and a new error code are not incompatible changes. Ignore the fields you do not know.

## Errors and repeated calls

Every error answers a body of two fields, `code` and `message`, with the status that fits it. Branch on `code`: it is stable, and the `message` is for people.

A call that starts a case or sends an event can carry an `Idempotency-Key` header, so that sending it again after a timeout does no harm. A key the project already used answers `200` with the case it started, as it stands, whatever the second body says, so use one key for each start. A key that starts with `intake:` is Keel's own and is refused.

## An example

This call starts a case of the type `loan` in the project `loans`. The service key goes in the header, and the case's fields in `data`:

```bash
curl -s -X POST https://keel.example/api/v1/projects/loans/cases \
  -H "Authorization: Bearer keel_k3J…" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: application-2026-000117" \
  -d '{"case_type": "loan", "data": {"applicant": "Ioana Popescu", "amount": "182000.00"}}'
```

The answer is `201` with the case's `case_id`, its `number`, its `stage` and its `status`. The routes an integration reads most are these:

| What | Route |
|---|---|
| Start a case | `POST /api/v1/projects/{project}/cases` |
| Read a case | `GET /api/v1/cases/{case_id}` |
| Send a case an event | `POST /api/v1/cases/{case_id}/events` |
| Start a process | `POST /api/v1/projects/{project}/processes` |
| Read the project's events | `GET /api/v1/projects/{project}/events` |

The document lists the rest, with the parameters and answers of each.
