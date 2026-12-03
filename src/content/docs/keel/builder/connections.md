---
title: Connections and credentials
sidebar:
  label: Connections
---

A **connection** lets a case type's [system steps](/keel/builder/steps/#a-system) call another system, such as your document store or core banking API. It holds the system's address, how to sign in, and the credential to send. Connections belong to the case type, so the case's history shows the case type making the call rather than someone's borrowed account. You manage them on the **Connections** tab.

## The list

The left side of the tab lists the case type's connections by name, each with its base URL. In a draft you see the draft's connections. With no draft open you see the published ones, read-only, with only their **Base URL** and **Authentication**. Editors and owners add one with **New connection** (the **+** beside the list) and give it a name: "It is made in the draft. Its calls need a base URL next."

![The Connections tab of a published case type: the connection dms, its Base URL and Authentication, and its credential.](../../../../assets/screenshots/keel-builder-connections.png)

## A connection

Pick a connection to see its settings. In a draft, editors and owners can change them in place:

| Setting | What it is |
|---|---|
| **Base URL** | The other system's address, such as `https://dms.example.com`. A system step's **Path** is added to it. |
| **Authentication** | How the connection signs in to the other system: **None**, **API key**, **Basic**, **Bearer token** or **OAuth2 client credentials**. Pick what the other system's owners tell you. |
| **Header** | For an API key: the name under which the other system expects the key. |
| **Token URL**, **Scope**, **Audience**, **Client authentication** | For OAuth2 client credentials: the address where Keel gets its sign-in token, the scope and audience it asks for, and **basic** or **post**. The other system's owners give you these. |
| **Idempotency-key header** | The name under which the other system expects a key that lets it tell a repeated call from a new one. "Empty for none." |
| **Acting person header** | The name under which the other system expects the person who did the work. "Empty for none. Only {"$acted": ...} may fill it." See below. |
| **Default timeout (seconds)** | How long a call may take when its step does not say. |

![The Connections tab in a draft: Base URL, Authentication, Idempotency-key header, Acting person header, Default timeout (seconds), and Credentials.](../../../../assets/screenshots/keel-builder-connections-draft.png)

A connection that sends a credential must use an address starting with `https`. The dry run refuses one that doesn't.

These settings live in the draft and are published with it.

### The acting person

Some systems record who did a piece of work, such as who filed a document. For those, set **Acting person header** to the header where that system expects the person. Leave it empty unless the other system asks for one.

Once it is set, a system step's call can name the person who last completed a given step or task, such as whoever did the underwriting review. In a process's system task, the hint above the **Request** boxes shows how to write that value. The acting person header carries only that person, and nothing else may fill it.

## Credentials

The credential is the secret a connection sends: an API key, a username and password, a bearer token, or an OAuth2 client's ID and secret. Credentials are never part of a draft. You set them on the **published** connection, and they apply at once.

Under **Credentials**, editors and owners see:

- **Set credential**, or **Replace credential** if one is already set. The dialog, **Set the *kind* credential of *connection***, asks for the parts of the secret, such as a **Token**, a **Username** and **Password**, or a **Client ID** and **Client secret**. It notes: "Keel keeps it sealed for the connection's hosts. It is not shown again." Press **Set credential**, and Keel Builder confirms **Credential set. It is not shown again.**
- **Delete credential**, which warns you first: "Calls that need it fail until a new one is set."

Each credential shows its kind, the hosts it is sent to, and who set it and when. Keel sends a credential only to the hosts the connection had when the credential was set. So if you publish a new base URL on another host, set the credential again.

For a connection that is new in a draft, the section says **Publish this connection before setting its credential.** A connection that authenticates with **None** says **It sends no credential.**

If your installation keeps no credentials, the tab says **Credentials are off in this installation.** Ask your administrator.

## Who changed credentials

Below the connections, **Who changed credentials** lists the case type's credential changes, newest first: who set, replaced or deleted which credential, on which connection, for which hosts, and when. If there are none, it says "No one has changed a credential of this case type yet."

## A process's connections

A [BPMN process](/keel/processes/) calls other systems through connections of its own, with the same settings as above. You create and change them in a draft on the **Connections** tab of the process's page (see [Processes](/keel/builder/processes/#the-connections-tab)), and they are published with it. They are separate from a case type's connections: this tab never lists them, and a case type and a process with the same key keep their connections and credentials apart.

You set a process connection's credentials on the published connection, just as for a case type, on the **Connections** tab of the process's page. You get the same **Set credential**, **Replace credential** and **Delete credential**, and the same list of who changed them.
