---
title: The platform API
description: Where to find the portal's OpenAPI document, the three ways a program signs in to the API, and the CSRF header a browser session must send.
---

The console and the [command line](/portal/developer/command-line/) work through an HTTP API, and your own programs can call the same API. This page says where its description is, how a program signs in, and when a call needs the CSRF header. For what each part of the API does, read the page of the feature: for example [data models](/portal/developer/data-models/#the-api) and [search](/portal/developer/search/#the-search-api).

## The OpenAPI document

The portal describes its API as an OpenAPI 3.0 document, in JSON, at:

```
GET /_portal/api/openapi.json
```

The portal answers it on every address it serves, and it needs no token.

- **It is made from the routes themselves** when the portal starts, so it always matches the version that answers. A new release adds its new routes to it.
- **It lists** each route with its method and path, and with its parameters, request body and answers where the route declares them. Some routes list only their method and path.
- **It names the three ways to sign in**: `bearer`, `oauth` and `cookie`, described below. What a route lets you do still depends on the person or service account behind the token, and on the token's scopes.
- **It leaves out** the pages of the sites, the portal's scripts and styles, and the request for an OAuth token. Service accounts describes that request: see [OAuth clients](/portal/console/service-accounts/#oauth-clients).
- **It is never kept.** The answer says `Cache-Control: private, no-store`, so read it again after an upgrade.

Any tool that reads OpenAPI 3.0 can use it, for example to make a client library or to fill an API client's list of requests.

## Three ways to sign in

| Way | What the program sends | Where it comes from |
| --- | --- | --- |
| API token (`bearer`) | `Authorization: Bearer pat_…` | **My tokens**, or a [service account](/portal/console/service-accounts/#api-tokens) |
| OAuth access token (`oauth`) | `Authorization: Bearer <token>` | A service account's [OAuth client](/portal/console/service-accounts/#oauth-clients) |
| Session cookie (`cookie`) | the cookie `portal_session` and the CSRF header | A person signing in with a browser |

A program should use an API token or an OAuth client. A session is for a browser.

If a request has an `Authorization` header, the portal looks only at that, and ignores any cookie sent with it. A bearer token that isn't valid gets no access, whatever else the request holds.

### An OAuth access token

An OAuth client asks for a token at `/_portal/oauth/token` on the tenant's address, with the `client_credentials` grant. The client's id and secret go in an HTTP Basic header, or as `client_id` and `client_secret` in the body. `scope` is optional: leave it out for all the client's scopes, or name some of them, separated by spaces.

```
POST /_portal/oauth/token
Authorization: Basic <client id and secret>
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials&scope=tenant:read
```

The answer holds `access_token`, `token_type` (`Bearer`), `expires_in` and `scope`. A token lasts 15 minutes, so ask again when it expires. An error comes back as `error` and `error_description`, as OAuth libraries expect.

## The CSRF header

A page of another website can make a signed-in person's browser send a request to the portal, cookie included. The CSRF header stops that from changing anything.

- **Who needs it:** only a request that signed in with the session cookie. A call with an API token or an OAuth access token never needs it.
- **Which requests:** every method except `GET`, `HEAD` and `OPTIONS`. These carry `x-portal-csrf: <token>`.
- **What happens without it:** a missing or wrong header gets `403` and this answer, and nothing is changed:

```json
{ "error": "csrf", "message": "The request is missing its CSRF token." }
```

- **Where the token is:** `POST /_portal/api/auth/sign-in` returns it as `csrf` once the person is signed in, and `GET /_portal/api/me` returns it for a session. It belongs to the session and ends with it.

```
PATCH /_portal/api/data/<model>/<id>
Cookie: portal_session=…
x-portal-csrf: <csrf from sign-in>
```

A few routes that plain HTML forms post to, such as sign-up and password reset, don't use the header, because a form can't send one. Each checks a token in a hidden form field, or where the form came from. A page of a site that calls the API as the signed-in person sends the header itself.

## Errors

A refused call answers with JSON that holds `error`, a short code to test for, and `message`, a sentence for people. Some errors add the `field` that caused them. Test the HTTP status and `error`, not the wording of `message`.
