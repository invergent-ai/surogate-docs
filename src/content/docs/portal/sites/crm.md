---
title: CRM records in Dynamics 365 and Salesforce
description: Make, read, change and find records in Microsoft Dynamics 365 and Salesforce from forms and jobs, such as a lead from a contact form.
---

The portal's **CRM** extension works with records in [Microsoft Dynamics 365](https://dynamics.microsoft.com) (its Dataverse tables) and [Salesforce](https://www.salesforce.com). A contact form can create a lead, a job can keep accounts in step, and an administrator's page can find a customer's cases. Like every extension, it is open to every tenant of the portal.

The portal always signs in as an app of yours, never as a person. What the app may do in the CRM is what it may do in the portal.

## Connect Dynamics 365

1. In Microsoft Entra, register an app and give it a client secret. Note the directory (tenant) id, the app's id and the secret.
2. In the Power Platform admin center, add the app to the environment as an **application user**, with a security role that can read and write the tables your steps use.
3. On **Connectors**, make a connector of the kind **A Microsoft Dynamics 365 environment**, with the environment's address (such as `https://contoso.crm4.dynamics.com`), the directory id and the app's id. Set its credential to the client secret.

**Test** asks the environment who the app is, and changes nothing.

## Connect Salesforce

1. In Salesforce Setup, make an **External Client App** with OAuth, and turn on the **client credentials flow**. Choose its **run-as user**: the portal can see and change exactly what that user can. A user with the **API Only** permission works best.
2. On **Connectors**, make a connector of the kind **A Salesforce org**, with the org's **My Domain** address (such as `https://acme.my.salesforce.com`, or a sandbox's) and the app's consumer key. Set its credential to the consumer secret.

**Test** reads the org's limits, and changes nothing.

## Work with a record

**A Dynamics 365 record** and **A Salesforce record** both have **What to do**:

- **Create** makes a record with the columns or fields you set, and keeps its id. Salesforce assigns records such as a Lead using the org's assignment rules; untick **Assign it by the org's rules** to keep the owner you set.
- **Read** keeps the columns or fields you name, or nothing if there is no such record.
- **Update** changes the columns or fields you set. It never creates a record that is not there.
- **Create or update** keeps a record in step. Dynamics 365 finds the record by its id or an alternate key, and Salesforce by an external id field. Use it in jobs that copy records, because a retried run never creates a second record.
- **Delete** removes the record.

Dynamics 365 names a table by its entity set, such as `contacts` or `accounts`, and a record by its id (a GUID) or an alternate key. To set a lookup, name the column with `@odata.bind` and give `/accounts(<id>)`.

An empty value is sent as empty, so a date or a choice left blank in a form does not stop the step.

## Find records

**Find Dynamics 365 records** and **Find Salesforce records** keep the records whose columns or fields equal the values you give, for example the contact whose email is the one typed into the form.

- **Columns to read** or **Fields to read**: names separated by commas. Salesforce can also read a field of a related record, such as `Account.Name`.
- **Fixed filter** (Dynamics 365, in OData) or **Fixed condition** (Salesforce, in SOQL): a condition you write yourself, such as `statecode eq 0`. It is used exactly as written, and no one's input ever reaches it.
- **Order by**, and how many to return: at most 5,000 from Dynamics 365 (50 if you leave it empty) and 2,000 from Salesforce (200).

The answer holds the records, and whether there are more.

The values you compare against are passed safely, whatever a person typed: they are compared as text. When a column holds a GUID, a date or a date-time, say so after its name: `_parentcustomerid_value:guid`, `createdon:date`, `CreatedDate:datetime`. Write dates as `2026-01-31` and date-times as `2026-01-31T09:30:00Z` (Salesforce needs the seconds). Name an alternate key's columns the same way.

## Who may do what

- **Jobs and administrators** can do everything.
- **Visitors** (through forms anyone may send and endpoints anyone may call) and **signed-in people who do not administer** can only create records. Reading, changing, deleting and finding are refused, both when the site is saved and when it runs. They get back the new record's id. Whatever goes wrong, they are only told *The record could not be saved.*
- Visitors can create at most 30 records an hour from one network, and 200 an hour across a portal. A signed-in person can create at most 30 an hour.

## Jobs and what visitors wrote

A job can do everything, acting for the site itself. So when a job works with something a visitor wrote, such as a record from a public form, its steps decide whose CRM record gets changed. A job that updates a contact found by an email a visitor typed will change whoever has that email. Find records by something the visitor cannot choose, or only create.

## Limits

- A run makes at most 20 calls to extensions. A job keeping many records in step runs again for the rest.
- An answer over 1 MB is refused, so ask for fewer records or columns.
- An endpoint answering GET can read one record with a query by its id. **Read** of a record is for POST endpoints, forms, flows and jobs.
- The 200 records an hour that visitors can create on a portal are shared between all of them.
- An administrator's API token that may call endpoints can do in the CRM whatever an administrator can.

When Dynamics 365 or Salesforce refuses a step run by a job or an administrator, the step fails with the service's own message. Secrets and tokens never appear in it.
