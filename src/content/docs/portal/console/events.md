---
title: Events
---

Things happen on the portal all the time. A person is created, an app is approved, a new configuration goes live. Apps have events of their own too, such as a deal won or a form sent. On **Events**, you as an administrator decide where these events go: to apps that take them, or to other services at their own addresses.

![The Events page: two wires, two webhooks and the latest deliveries.](../../../../assets/screenshots/portal-events.png)

## Wires

A wire sends an event to an app that takes it. Each app lists in its manifest which events it sends and which it takes, so the console only offers pairs that fit together.

1. Press **New wire**.
2. Choose the **Event**. The portal's own events come first, then the apps' events.
3. Choose the **Receiver**. A receiver that can't get this event is still listed, but you can't choose it, and it says why. You'll see **needs city** when it needs something the event can't always give, and **takes events only in the browser** or **takes events only at its webhook** when sender and receiver never meet.
4. If the event is about a person, the dialog shows what the receiving app will learn about each person, based on what you [approved](/portal/console/apps/) for it. For an app's own events, it shows what the app will learn when an event names a person.
5. Press **Create wire**.

![The new wire dialog says what the receiving app will learn about each person.](../../../../assets/screenshots/portal-event-wire.png)

Each wire shows whether it's **Live**. A wire is **Broken** when:

- an app is waiting for approval;
- an app's new version no longer declares the event or the receiver;
- the receiver now needs something the event can't always give, or can no longer get the event.

A broken wire sends nothing, and anything it still had to send is cancelled. When the site's files remove an app, its wires are removed too.

**Delete** stops a wire straight away, along with anything it still had to send.

## The portal's events

| Event | When |
| --- | --- |
| Person created | Someone creates a person on the console, through the API, or a provisioning system adds them |
| Person changed | A person's details or roles change, or a provisioning system removes them (the account stays, disabled) |
| Person erased | A person is [erased](/portal/console/users/#personal-data) |
| Person signed in | A person signs in |
| Configuration activated | A new configuration goes live |
| App approved, Approval revoked | An administrator approves or revokes an app |

People added or changed by a [directory](/portal/console/directories/) sync, or when they first sign in with a sign-in provider, don't raise these events yet.

## Webhooks

A webhook sends events to any service that gives you an address for them, such as a CRM or a log store.

1. Press **New webhook**.
2. **URL**: the service's address. It starts with `https://`.
3. **Description**: what the service is, so whoever reads the list later knows.
4. Tick the events it should get, or **All events**. Events that apps send only on the page, in the browser, aren't listed, because they never reach a server.
5. Press **Create webhook**. Copy the **Signing secret** and send it to the service's team over a safe channel. You'll only see it this once.

The service gets each event signed with the secret, so it can tell the request really comes from your portal. When the event is about a person, it includes the person's id, name and email.

- **Disable** stops sending to the webhook and cancels anything it still had to send. The console asks you to confirm first. **Enable** starts it again with new events.
- **New secret** gives the webhook a new secret, once you confirm. The old one stops working immediately, so pass the new one to the service straight away.
- **Delete** removes the webhook.

## Deliveries

**Deliveries** lists the latest events sent and how each one went. Choose a status to see only those deliveries.

| Status | Means |
| --- | --- |
| **Delivered** | The app or service received it. |
| **Waiting** | It will be sent, or sent again. If a delivery fails, the portal tries again after a minute, then waits longer each time, for about two days. |
| **Failed** | It failed eight times, or the service said it no longer wants it. |
| **Cancelled** | Its wire was deleted or broke, its webhook was disabled or no longer takes the event, or the receiving app is no longer approved or no longer takes what was sent. |

Each delivery that didn't go through says why, such as **no answer in time** or **its webhook was disabled**. **Retry** sends a failed or cancelled delivery again, right away. You won't see it if the wire or webhook it was for is gone. Delivered, failed and cancelled deliveries are kept for 30 days.

Every wire, webhook and retry is recorded in the [audit log](/portal/console/audit/).
