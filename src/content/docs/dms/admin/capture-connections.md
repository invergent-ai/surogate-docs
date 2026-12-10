---
title: Capture connections
sidebar:
  label: Capture connections
---

This page is for administrators who connect Capture to something the DMS does not hold: a customer's record, a price, the answer of a service. A connection is made once, and rules, template fields and flow steps then name it.

## What a connection is

A rule, a [template](/dms/admin/capture-templates/) field or a [flow](/dms/admin/capture-flows/) step that needs something outside the DMS asks a **connection**. Open **Administration › Capture connections** to make one. You need the permission to manage Capture for the whole institution. The page lists the connections by **Name**, **Kind** and **State** (**On** or **Off**).

There are three kinds, and a connection never changes its kind:

| Kind | What it is | What you set |
|---|---|---|
| **Database** | A database that a lookup reads. | **Host**, **Port**, **Database**, **User**, **Encryption**, **Certificate authority (PEM)** and the **Query**. |
| **Web address** | An address that answers a lookup with JSON. | The **Address** with `{value}` once, the **Header that carries the secret**, and the **Path to the rows in the answer**. |
| **Service** | A service that a flow step calls with the data of the capture. | The **Address** and the **Header that carries the secret**. |

Choose **Add a connection**, choose the kind first, then give the name and the settings of that kind. **Edit** opens the same form.

## The secret

The secret is the database's **Password**, the **Value of the header** that a web address or a service receives, or the service's **Key**. It is kept encrypted and never shown again: the field says **Kept, type to replace**, and what you type replaces it. Leave it empty to keep it. A connection whose secret was kept under another signing key does not open, and says so when it is tried: type the secret again. When you change where the secret would go (the host, port, database, user, encryption or certificate of a database, or the address or header of the others), you must type the secret again, so that a stored secret is never sent to a place it was not given for.

## What a database connection may do

- The query starts with `SELECT` or `WITH`, has at most 4,000 characters, no `;`, no comment and no numbered parameter. It has `:value` where the looked-up value goes. The DMS sends the value as a parameter, never pasted into the text.
- Give the connection a user that may only read. The DMS also opens every transaction read only, keeps at most 20 rows of the answer, and gives the lookup 3 seconds to connect and 3 to run, 5 in all.
- **Encryption** is **Encrypted, the certificate is checked** by default. **Encrypted, the certificate is not checked** and **Not encrypted** are there for a database you trust on its network.
- The database of the DMS itself, and the machine the DMS runs on, are refused, also under another name that leads to the same database.
- Ask your IT team to let the DMS reach the database's host and port. Without it a lookup says the source did not answer.

## What an address may be

A web address or a service follows the rules of the addresses the DMS calls elsewhere: `https://`, or `http://` to a host inside your installation's cluster, with no user name and at most 2,000 characters. A lookup puts the value at `{value}` (once, in the path or the query), reads at most 256 KiB, does not follow a redirect and counts a 404 as no row. A service is called with the data of the capture and has 10 seconds. After you make a connection to an `https://` address, ask your IT team to run the deploy again, so that the address is allowed; an `http://` address in another part of the cluster needs a rule from your IT team too.

## Try

**Try** (for a database or a web address) asks the connection for a value you type, the way a lookup would, and shows what came back: how many rows (at most 20), the columns, and the rows with each value cut to 200 characters. The audit log keeps the outcome and the count, never the value. The outcome is one of:

| The page says | It means |
|---|---|
| Rows found: {count} | The source answered. |
| The source answered and has no row for this value. | No row. |
| The source did not answer. | It could not be reached, the login failed, it answered with a fault, or the value does not fit. |
| The source took too long to answer. | A timeout. |
| The answer is too large. | More than 256 KiB. |
| The source refused the request. | A wrong key, for example. |
| The address sends the caller elsewhere, which a lookup does not follow. | A redirect. |
| The secret cannot be read: it was kept under another signing key. Type it again. | See [The secret](#the-secret). |

For a web address inside the cluster, **Try** shows only the number of rows and the names of the columns, not the rows. A service is not tried here, because it acts on what it is sent. A connection that is off is not tried.

## Switching off

A connection is never deleted. **Off** stops every lookup and step that names it: a lookup says the source did not answer, and a Service call step waits for a person. The name stays taken. A change takes effect for the next lookup, not for one under way. Every change, and every try, is in the [audit log](/dms/admin/audit-log/), without the secret.

## Before real use

1. Make the connection with a user that may only read, and try it with a value you know and one you know is not there.
2. Name it in a template field or a flow step, and try the template or the flow on a capture ([Capture templates](/dms/admin/capture-templates/#found-in-a-connection)).
3. Check what leaves the DMS: for a lookup, the value of the field; for a service, what the [Service call step](/dms/admin/capture-flows/#the-service-call-step) says.
