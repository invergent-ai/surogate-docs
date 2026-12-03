---
title: Payments with Stripe
description: Take payments and subscriptions through Stripe Checkout, call Stripe's API from forms and jobs, and run jobs when Stripe says a payment succeeded.
---

The portal's **Payments** extension lets you take payments through [Stripe](https://stripe.com). A form can open a Stripe Checkout page where the person pays or subscribes. A job, or a form sent by someone signed in, can call Stripe's API for customers, subscriptions and refunds. And a job can run when Stripe tells the portal that something happened, such as a successful payment. Like every extension, it is open to every tenant of the portal.

## Connect your Stripe account

On **Connectors**, make a connector of the kind **A Stripe account**. Set its credential to Stripe's secret key, which you find in Stripe's Dashboard under **Developers → API keys**. A restricted key (`rk_…`) that can only do what your steps need is the safer choice. **Test** reads the account's balance and changes nothing.

To run jobs on Stripe's events, tick **It hears Stripe's events**. The connector's page then shows the address Stripe should send its events to. In Stripe's Dashboard, under **Developers → Webhooks**, add an endpoint with that address. Choose **snapshot** events, with the API version **2024-06-20**, and the event types your jobs use. Then set the endpoint's signing secret (`whsec_…`) as the connector's credential, alongside the secret key. A connector holds one signing secret, so events from your own account and from connected accounts need two endpoints and two connectors. Test mode events never run a live key's jobs, and live events never run a test key's jobs.

## Open a Checkout

In an action list, **Open a Stripe Checkout** creates a Stripe Checkout page and keeps its address. A **Go to a page** step then sends the person there. For a form, add `https://checkout.stripe.com` under **Other sites it may send people to**.

- **Pay once, or subscribe.**
- **Items:** a list where each item is either a Stripe price (`{price: "price_…", quantity: 1}`) or a price you set here (`{name, amount, currency, quantity}`, plus `interval` for a subscription: day, week, month or year). The amount is a whole number in the currency's smallest unit, so 1999 means 19.99 lei. A payment can have up to 100 items, and a subscription up to 20.
- **Address after paying** and **Address when the person gives up**: https addresses on one of the portal's own sites. Stripe puts the Checkout's id wherever the address says `{CHECKOUT_SESSION_ID}`.
- **Stripe customer** (`cus_…`) or **The person's email**, but not both. **Metadata** takes up to 50 names, which are also attached to the payment or subscription.
- **Connected account** (`acct_…`): for Stripe Connect, the account the Checkout is created on.

A Checkout is opened only once per run, even if the run is retried. **Once for** makes it once per value of your choice, such as an order's number, no matter which run asks. Visitors can open at most 600 Checkouts an hour on a portal; refused attempts do not count.

## Call Stripe

**Call Stripe** calls Stripe's API and keeps Stripe's answer. You give the method (GET, POST or DELETE), a path under `/v1/` such as `/v1/customers` or `/v1/refunds`, and the parameters as a map. Only someone signed in, or a job, can make the call. It is never made from a public form, or on behalf of a person being seen as someone else. Like a Checkout, a POST is made only once per run.

When Stripe refuses a call, the step fails with Stripe's own message. The connector's key never appears in it.

## When Stripe sends an event

A job can start for each event that a connector hearing Stripe's events receives, as long as the event is of a type the job names, such as `checkout.session.completed` or `invoice.paid` (or `*` for all). In the job editor, set **It runs** to **When Stripe sends an event**. The run reads the event's `trigger.type` and its object, `trigger.object`. An object over 64 KB gives only its id and kind, so read it again with **Call Stripe**.

- Each event runs the job once, even if Stripe sends it again. Events can arrive in any order, so read the current state from Stripe when it matters.
- Each event is checked against Stripe's signature, within 5 minutes. Payments made by slower methods complete later, so listen for `checkout.session.async_payment_succeeded` too.
- If the job already has 100 events waiting, Stripe is asked to send the event again later, so none are lost.
- An event caused by the job's own call to Stripe runs the job one level deeper. After three levels, it stops.
