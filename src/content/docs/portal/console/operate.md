---
title: Health, logs and updates
description: "For install administrators: whether what the portal needs answers, who is told when something is down, the servers' warnings and errors, and which version runs."
---

These pages are for **install administrators**. You'll find them on the main portal's console, next to **Tenants**.

## Health

**Health** lists each check with its state (**OK**, **Attention** or **Down**), what it saw and how long it took. The page refreshes every half minute. The checks are:

- **Database**: it answers.
- **Tenants' configuration**: every tenant has a live configuration.
- **Event deliveries**: how many failed in the last hour. One failure is enough for Attention. A single tenant's subscriber that stops answering doesn't count as an outage of the whole install.
- **Jobs**: how many failed in the last hour. One failure means Attention, fifty mean Down.
- **Mail**: how long the oldest mail has been waiting. Past 15 minutes it's Attention, past an hour it's Down. You only see this check when the install has a mail server.
- **Site files store**, **Search** and **Analytics**: they answer. You only see these when the install has them.

Any check that takes longer than 3 seconds to answer is **Down**. The page also tells you which server ran the checks. If you have several servers, they all see the same database and services, so the result is the same from any of them.

## Alerts

Under **Alerts**, write up to 10 **Email addresses** and, if you like, a **Webhook**. The webhook is an https address that accepts a JSON message with a `text` field, such as a chat channel's incoming webhook. It's kept as a secret, so the page shows only its host.

When a check goes **Down**, one server sends one message. When the check recovers, a second message goes out straight away. If the same check goes down again within an hour of its last message, you hear about it only once that hour has passed. A message that fails to send is retried the next minute.

A few things to know:

- Email alerts need the install's mail server. Without one, only the webhook can be notified.
- **Attention** shows on the page but sends nothing.
- The database has no alert, because sending an alert needs the database. The cluster's own probes watch it instead.

## Logs

**Logs** lists the servers' warnings and errors from the last seven days, newest first, up to 200 at a time. Each entry shows when it happened, which server it came from, the message, and the error's type and message. Use **At least** to choose warnings or only errors, and **Words** to search.

Addresses are cut down to their site. Any email, password inside an address, value the database quotes back, long code or long number is hidden. Still, read the logs before you share them.

## Updates

**Updates** shows the version that's running and the newest one released. The portal reads this from the image registry with the install's pull credential; without it, you'll see **Cannot check**. The portal never upgrades itself. To upgrade, run the installer's portal stage on the cluster's node.

## Metrics and traces

An install can send OpenTelemetry metrics and traces to a collector, which you set at install time. Metrics cover request and database times, mail waiting and failing deliveries. Traces are a sample of requests, grouped by route, and never include the address or who made the request. If you don't set a collector, nothing is sent.

Every server reports the mail waiting and the failing deliveries for the whole install. So when you chart them, show the largest value across servers, not the sum.
