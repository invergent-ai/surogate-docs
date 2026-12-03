---
title: CRM records in Dynamics 365 and Salesforce
description: The dynamics and salesforce connectors and the dynamicsRecord, dynamicsQuery, salesforceRecord and salesforceQuery actions, as the site's configuration writes them.
---

This page shows how the site's configuration writes these connectors and actions. For what they do and their limits, see [CRM records in Dynamics 365 and Salesforce](/portal/sites/crm/).

## A Dynamics 365 connector

In `connectors/crm.yaml`:

```yaml
name: { ro: CRM, en: CRM }
kind: dynamics
url: https://contoso.crm4.dynamics.com
directory: 0f3c2a1b-5d6e-4f70-8a9b-0c1d2e3f4a5b
clientId: 6a7b8c9d-0e1f-4a2b-8c3d-4e5f6a7b8c9d
```

Its credential is `clientSecret`, which you set in the console.

## A Salesforce connector

```yaml
name: { ro: Vânzări, en: Sales }
kind: salesforce
url: https://acme.my.salesforce.com
clientId: 3MVG9…
```

Its credential is `clientSecret`: the app's consumer secret.

## A record

```yaml
- type: salesforceRecord
  connector: sales
  op: create
  object: Lead
  values:
    Email: form.email
    LastName: form.name
    Company: "'—'"
  assign: true
  into: lead
- type: dynamicsRecord
  connector: crm
  op: upsert
  table: contacts
  key:
    emailaddress1: form.email
  values:
    firstname: form.firstName
    "parentcustomerid_account@odata.bind": "'/accounts(' + vars.account + ')'"
  into: contact
```

- `op`: `create`, `get`, `update`, `upsert` or `delete`.
- Dynamics 365 takes a `table`. Every op except `create` also needs `id` (an expression that gives a GUID) or `key` (a map of columns to expressions). `update` and `upsert` take `values`, and `get` takes `select` (a comma-separated list of columns).
- Salesforce takes an `object`. `get`, `update` and `delete` need an `id`, and `upsert` needs `externalField` and `externalId`. `update` and `upsert` take `values`, and `get` takes `fields` (the record's own). `create` and `upsert` take `assign`, true or false; leave it out and Salesforce's assignment rules decide.
- What `into` keeps depends on the op: `{id}` for `create` (and for `upsert` in Dynamics 365), `{id, created}` for Salesforce's `upsert`, the record or `null` for `get`, and `{done}` for `update` and `delete`.

## A query

```yaml
- type: dynamicsQuery
  connector: crm
  table: incidents
  select: title,ticketnumber,statecode
  where:
    "_customerid_value:guid": vars.contact
  filter: statecode eq 0
  orderBy: createdon desc
  top: "20"
  into: cases
- type: salesforceQuery
  connector: sales
  object: Contact
  fields: Id, Name, Account.Name
  where:
    Email: form.email
  maxRecords: "5"
  into: found
```

- `where`: each column or field must equal its expression's value. Values are compared as text unless the name ends in `:guid`, `:date` or `:datetime`. `filter` and `orderBy` go to the service exactly as you write them.
- `into` keeps `{records, more}`.

A form with `public: true`, or an endpoint with `access: public` or a `cache`, can only use record actions with `op: create`. Anything else is refused with `crm_public`.
