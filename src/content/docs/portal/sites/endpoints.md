---
title: API endpoints
description: The portal's own REST endpoints, each running a list of actions and answering as they say.
---

Give other programs, apps and pages an address on your portal to call: a count of requests, a list of open cases, a record added from another system.

Each API endpoint runs a list of [actions](/portal/sites/actions/), and those actions decide the answer.

## What people see

An endpoint has no page of its own. A program, an app or a page of the site calls its address and gets back JSON, text or a redirect. Administrators see every endpoint under **Endpoints** in the console, with who may call it and its most recent calls:

![The API endpoints page with New endpoint: the endpoint GET /_portal/endpoints/program, marked Anyone and "kept 60 s", with Edit, and under Last calls its calls, each stopped with HTTP 200 and how long it took, with a Log button.](../../../../assets/screenshots/portal-endpoints-console.png)

See [Its calls](#its-calls).

## Write an endpoint

An endpoint has a path of lower-case words joined by `/`, and a method: GET, POST, PUT, PATCH or DELETE. Two endpoints can share a path as long as their methods differ. A call looks like `https://<your portal>/_portal/endpoints/requests/count?status=new`. In the console, a description says what the endpoint is for.

### In the console

Under **Endpoints**, **New endpoint** makes one and **Edit** opens one. The editor has four tabs:

- **Settings:** the id (lower-case letters, digits and hyphens, fixed once saved), a description, the method, the path, and **Who may call it**. **Keep each call's full log (debug)** keeps everything the actions logged.
- **Parameters:** **Add a parameter** adds a row with its name, its type, whether it is **Required**, and, for text, its maximum length. If you give a name twice, the first one wins.
- **Actions:** the actions the endpoint runs on each call, built the same way as a form's [steps](/portal/console/forms/#steps), and under **When it fails** the ones that run instead when an action fails. **Answer the call** gives the answer, as JSON, text or a redirect, with its status. Expressions read each parameter as `params.<name>`, and the error as `error` when something fails. An endpoint that only reads (a GET, or one anyone may call) isn't offered actions that change records or files.
- **Web:** for a public GET, how many seconds its answer is kept. Also the sites that may call it from a browser, and the sites it may send people to, each as an https address such as `https://example.ro` on its own line. A private endpoint has neither.

![The Actions tab of the endpoint program, which only reads: Set values, then two Answer the call actions. The first is open: Answer as, Status code, its Body built from params.zi, and the address to send people to, left empty.](../../../../assets/screenshots/portal-endpoint-edit.png)

Problems show up at their field as you type, and **Save** waits until they're all fixed. A problem in another file, such as a form that calls an endpoint you remove, is listed above the tabs with that file's name. **Remove** deletes the endpoint after asking you to confirm. Its address then answers as if it never existed.

Developers can also write endpoints in the site's configuration: see [Developer: API endpoints](/portal/developer/endpoints/#write-an-endpoint).

## Parameters

An endpoint names the values a call passes in, each with a type: text (at most 1000 characters, unless the endpoint sets a different maximum), a number, a whole number, true or false, a day such as 2026-11-10, a record's id, or any JSON.

A GET or DELETE call passes them in the address; other methods pass them in a JSON body. The call is refused with 400, before anything runs, if it passes a parameter the endpoint doesn't take, passes one twice, passes one of the wrong type, or has a required one missing. A parameter that isn't passed has no value.

## Its actions and its answer

The actions can read what the call passed in, the person calling, whatever earlier actions kept, and the named values. They can also call [flows](/portal/sites/flows/). The answer comes from the action that responds:

- JSON, with a status (200 by default);
- text;
- a redirect, which sends the caller to a page of the site, or to an address listed in the endpoint's redirects.

Nothing after the answer runs. If no action answers, the answer is empty (204). When the list fails, the endpoint's error handling runs and can read the error's message. If that doesn't answer either, the caller gets a 500 with the action's error message.

An endpoint never sends mail and never signs with a connector's secret. A GET endpoint, or one anyone may call, never adds, changes or deletes records or files.

## Who may call it

- Anyone: visitors may call it 60 times a minute from one address.
- People signed in: a person signed in to the portal, or a program with a token that holds **Call the portal's API endpoints**.
- Programs with a token: only a program with such a token.
- Only the portal's own actions: a private endpoint. See [Private endpoints](#private-endpoints).

For **People signed in** and **Programs with a token**, tick **Only people with these roles** to narrow it down. Then only someone who holds one of the ticked [roles](/portal/console/roles/), or an administrator, may call it. A program holds a role through its [service account](/portal/console/service-accounts/). Anyone without one of the roles is refused with **403**. Leave every role unticked to let in everyone the access setting allows.

![An endpoint's Settings: who may call it is People signed in, narrowed to the roles Platform administrator and DSP/DMS user.](../../../../assets/screenshots/portal-endpoint-roles.png)

When a page of the portal calls an endpoint as the signed-in person, it sends the page's CSRF token, just as other API calls do.

## Keep answers, and other sites

A public GET endpoint's answer can be kept for a while, such as 60 seconds, and served to everyone. In that case it is always built as a visitor would see it. A change to the site's configuration rebuilds it.

An endpoint can let pages on other sites call it from the browser, by naming those sites. A public endpoint may name any site.

## Private endpoints

A private endpoint does work that the portal's forms, flows, jobs and other endpoints share. Nobody outside calls it: from outside, it answers as if it doesn't exist. It takes no cross-site calls, keeps no answers and sends no redirects.

An action list can call it, or any other endpoint of the portal:

- **What it is given:** the endpoint's parameters, each of its type. The portal checks them when the configuration is published.
- **What comes back:** the answer's status and body, plus its location for a redirect. An answer outside 200 to 299 fails the action, unless the call lists that status as fine. The answer is still kept for the error handling.
- **As whom:** the endpoint runs as the same person the calling list runs as, or as a visitor, on the same site. An endpoint for people signed in needs a person, so a job that calls one needs a person to run as. An endpoint for programs with a token is never called this way, and an administrator viewing the portal as someone else calls no endpoints on their behalf.
- **Where:** a form, flow, job or endpoint that is allowed to change records can call endpoints. A GET endpoint, or one anyone may call, cannot.
- **Limits:** a run calls at most 5 endpoints. Endpoints call one another at most three deep, and ten times in all, within the caller's time.

When you publish, the portal checks that no endpoint calls back to itself, and that the endpoints a job calls use no connector that signs in as each person.

Each call appears in the endpoint's calls, with what called it. When the caller handles a failed call itself, with its own error handling or by listing the status as fine, no job hears about that failure.

## Its calls

**Endpoints** in the console lists every endpoint with who may call it, and its most recent calls: how each one ended, the status of its answer, and how long it took. **Log** shows a call's log. Only errors are kept, unless the endpoint is set to debug. What it answered is never kept.
