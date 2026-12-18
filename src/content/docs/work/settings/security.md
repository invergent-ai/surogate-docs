---
title: Security alerts
---

The **Security** tab raises an alert when one source behaves like an attacker against your agents, and lets you set the rules behind it and where the alerts go. Only the project's owners can open it. Members who can edit a project see its alerts on an agent's **Metrics** tab and can acknowledge them there.

<!-- summary -->
- Four kinds of unusual use are watched: too many messages from one source, repeated blocked prompt-injection attempts, a sweep through a knowledge base, and a flood of different prompts.
- Each alert names the source (a visitor, an IP address, an API key or the agent), what it did and when, and links to the conversations. It holds no message text.
- Alerts show on the agent's Metrics tab and here, are sent by e-mail and to a webhook, and are written to the [audit log](/work/settings/audit/) so your security team gets them too.
- Owners edit the rules in Studio. A change applies within seconds.
- A source that goes on after its alert adds to the same alert; it does not send another message until the quiet period ends.

You'll find the tab in **Settings**. It shows the active project.

![The Security tab in Settings: the line "Monitoring is on", the Alerts list filtered to Open with one High alert, Repeated injection attempts, for the test agent, opened to show its evidence: the first and last event, three blocked prompt injections, the kind of injection found, and the conversation it names.](../../../../assets/screenshots/work-settings-security-alerts.png)

## What is watched

| It looks for | Example |
|---|---|
| **Too many messages** from one visitor, one IP address or one API key in a short time | 23 messages in 1 minute from one website visitor |
| **Repeated blocked injection attempts**: messages the [prompt injection screen](/work/workflow/governance/#prompt-injection-screening) refused | 4 blocked attempts in 10 minutes from one IP address |
| **A sweep through a knowledge base**: many different searches and page reads by one source, not the same question asked again | 71 different lookups in 1 hour |
| **A flood of different prompts**: a very large number of prompts from one source, almost all different from each other, the way someone copying how your agent answers would send them | 162 different prompts in 24 hours |

Messages sent by Surogate itself (scheduled runs, automatic check-ins, test conversations, and the conversations you start yourself in Studio) are never counted.

A visitor on your website is recognised by a code, not by the id your site gave them. A person on Slack, Teams, Telegram or Discord is recognised as a person, not as the group chat they write in, and shown by the id that app gave them. On every other channel (WhatsApp, a phone call, the API, the web chat) a sender is shown as a code: a phone number, an e-mail address or the id your own site gave the person never appears in an alert.

## Alerts

Open **Settings**, then **Security**. The **Alerts** list shows one row for each alert:

- **Time**, **Rule** with its severity (High, Medium or Low), the **Agent**, and **What happened**: how many of what, in how long, from whom. If the source went on after the alert, it says "seen 3 times".
- Click a row to see the evidence: the first and the last event, how the events divide by type, which kinds of prompt injection were found, which knowledge bases were searched, and up to 20 conversations. Click a conversation's code to open it.
- **Status** shows **Open** alerts by default. Choose **Acknowledged** or **All** to see the others, and an **Agent** to narrow the list. **Load more** shows older alerts. Alerts are kept for 180 days, even if the conversation they name is deleted sooner, and an alert for a rule counted per IP address holds that address.

Click **Acknowledge** to say you have seen an alert. You can add a note. The alert stays in the list under **Acknowledged** with your name and the note, and the acknowledgement is recorded in the audit log. Acknowledging does not stop the quiet period: the same source does not raise the same alert again until it ends.

![The question Studio asks when you acknowledge an alert: the alert it names and the optional Note box filled in, with the Cancel and Acknowledge buttons.](../../../../assets/screenshots/work-settings-security-acknowledge-dialog.png)

![The Alerts list filtered to Acknowledged: the same alert with a line under it saying who acknowledged it and the note, and its evidence opened.](../../../../assets/screenshots/work-settings-security-acknowledged.png)

At the top of the tab, one line says whether monitoring is running:

| The line says | It means |
|---|---|
| **Monitoring is on. Checked up to …** | Alerts are being raised, and events up to that time have been looked at. |
| **Monitoring is catching up after a restart.** | It is reading the recent past again before it raises anything new. |
| **Monitoring has stopped since …** | Alerts resume when it restarts; nothing is lost. If you did not expect this, tell your administrator. |
| **Monitoring has not started yet.** | It has not run on this installation yet. |

### On an agent's Metrics tab

The **Security alerts** card on the [Metrics tab](/work/workflow/configure-agent/#metrics) shows the agent's five newest alerts: every open one first, however old, then the ones already acknowledged in the last seven days, with **Acknowledge** next to each open one. It says how many are open, or **None open**. Owners also see a link to **All alerts and rules**.

![The Security alerts card on an agent's Metrics tab: 1 open, the High alert Repeated injection attempts with what happened, the Acknowledge button next to it, and the link All alerts and rules.](../../../../assets/screenshots/work-metrics-security-alerts.png)

## Rules

The **Rules** list shows what is counted, per what, the limit, and the severity of each rule. Until an owner saves rules, the project runs these defaults, and a line above the list says so ("These are the default rules. Saving makes them yours.").

| Rule | Counts | Per | In | Limit | Severity |
|---|---|---|---|---|---|
| Message rate per visitor | messages | visitor | 1 minute | 15 | Medium |
| Message rate per IP address | messages | IP address | 1 minute | 40 | Medium |
| Message rate per API key | messages | API key | 1 minute | 120 | Medium |
| Repeated injection attempts | blocked injection attempts | visitor | 10 minutes | 3 | High |
| Injection attempts from one IP address | blocked injection attempts | IP address | 1 hour | 5 | High |
| Injection attempts with one API key | blocked injection attempts | API key | 1 hour | 5 | High |
| Injection attempts against the agent | blocked injection attempts | agent | 1 hour | 25 | High |
| Knowledge base enumeration | different lookups | visitor | 1 hour | 60 | High |
| Knowledge base enumeration with one API key | different lookups | API key | 1 hour | 300 | High |
| Model extraction | different prompts | visitor | 24 hours | 150, at least 80% different | High |
| Model extraction from one IP address | different prompts | IP address | 24 hours | 300, at least 80% different | High |
| Model extraction with one API key | different prompts | API key | 24 hours | 2000, at least 90% different | Medium |

A person typing waits for each answer, so 15 messages in a minute is automation. 40 per IP address leaves room for an office behind one address. The numbers are a starting point: change them to fit your traffic.

Click **Add rule**, or **Edit** on a row. The form has:

| Field | What it does |
|---|---|
| **Name** | Up to 80 characters; each rule in the project has its own name. |
| **What to count** | **Events of these types** (messages, blocked prompt injections, governance denials, suspicious document passages read, blocked answers, knowledge base searches: tick the kinds to add together), **Different knowledge-base lookups**, or **Different prompts**. |
| **Per** | **Visitor**, **IP address**, **API key** or **Agent**. Each source is counted on its own, for each agent. A rule whose source is unknown for an event (an IP address for a conversation on Slack) skips that event. |
| **Limit** | The number at which the alert is raised, from 1 to 10,000. |
| **Window** | How far back to count, from 1 minute to 24 hours. |
| **At least … % of them different** | Only for different prompts: the share of the prompts that must be different. This is what separates a sweep from a person who repeats themselves. |
| **Severity** | High, Medium or Low. It shows on the alert and in the audit log. |
| **After an alert, stay quiet for** | How long the same source does not raise the same alert again, from 1 minute to 7 days. In the meantime the alert counts how often it was seen. |

The switch at the start of a row turns a rule off without deleting it. **Delete** removes it after you confirm.

Changes stay on the page until you click **Save rules**. Studio checks every rule and, if it refuses one, shows why under the field. **Reset to defaults** removes your rules after you confirm. A saved change applies within seconds, with nothing to restart, and changing what a rule counts or its window starts that rule's count again from that moment. Saving or resetting the rules is recorded in the audit log.

![The Add rule form on the Rules list: Name, What to count set to Events of these types with Messages ticked, Per set to Visitor, Limit, Window, Severity, and After an alert, stay quiet for, with the Cancel and Done buttons.](../../../../assets/screenshots/work-settings-security-rules.png)

## Where alerts go

Under **Where alerts go**, an alert is sent to each destination that is on.

**E-mail.** The mail names the rule, the agent, how many of what from whom, the times, and a link to the agent's Metrics tab. It quotes no message. It goes to the addresses you list under **Send to** (separate them with commas; up to 20), or, when the box is empty, to every owner of the project who has an address. If the switch is off and says **Your administrator has not set up outgoing e-mail**, ask your administrator to set it up; the webhook works without it.

**Webhook.** Enter an HTTPS address that a person or a service of yours listens on, and turn the switch on. Each alert is sent there as JSON and signed, so the receiver can check that it came from Surogate: the header `X-Surogate-Signature` is `v1=` and the HMAC-SHA256 of the timestamp, a dot and the body, made with your project's signing secret (the timestamp is in `X-Surogate-Timestamp`). The address must be public: addresses inside private networks are refused when you save. A delivery that fails is tried again after 30 seconds, 2 minutes, 10 minutes, 1 hour and 6 hours.

**Signing secret.** It says whether one is **set**. **Rotate secret** makes a new one and shows it once, with **Copy it now: it is not shown again.** The old one stops working at once. Update your receiver before you rotate, or rotate and update straight away.

Click **Save** to keep your changes. **Send a test alert** sends one made-up alert to each destination that is on, now, and says for each whether it arrived or why not. A test alert is not stored and does not appear in the list.

Changes to where alerts go are recorded in the audit log. The secret is never in it.

![The Webhook part of Where alerts go, with the switch off: the URL box, the line that says each alert is sent as signed JSON, Signing secret: not set with Rotate secret, and the Save and Send a test alert buttons.](../../../../assets/screenshots/work-settings-security-delivery.png)

## Prompt-injection patterns

Installation administrators see one more section: **Prompt-injection patterns**. The [prompt injection screen](/work/workflow/governance/#prompt-injection-screening) refuses messages that match a pattern. The patterns here apply to **every project** on the installation, not only this one, and a change takes effect within 15 seconds, with no release.

- The patterns that come with Surogate are listed by category, each with **Turn off** or **Turn on**. A pattern that is turned off no longer refuses anything; the list shows who turned it off. Turn one off when it refuses ordinary messages of your customers.
- **Add a pattern** takes a category, a pattern (a regular expression) and a note. A pattern you add is shown with who added it and when, and **Delete** removes it.
- **Test a message** says whether a message would be refused now, and which kind of attack it matched.

A new pattern is checked before it is kept, because a bad one slows every conversation. Studio says why when it refuses one:

| It says | Why |
|---|---|
| **A pattern must be 3 to 200 characters long.** | Too short to be specific, or too long. |
| **Not a valid regular expression: …** | The pattern does not parse. |
| **Unbounded repeats (\*, +) may only follow one character or class. Use a bounded repeat such as {0,200}.** | A repeat that can grow without limit on a group or on `.` can make matching very slow. Write `.{0,200}`. |
| **Repeats of a group (such as {1,20}) may not contain alternatives (\|) or optional or repeated parts.** | A repeated group that offers a choice or an optional part can take very long on ordinary text, even with a limit. Repeat one character or class, or a fixed run such as `(?:ab){0,20}`. |
| **The pattern matches empty text.** | It would match every message. |
| **The pattern matches an ordinary message: "…".** | It would refuse a normal sentence, such as "What are your opening hours on Saturday?". |
| **The pattern is too slow on long text.** | It took too long on a long message. |
| **The pattern could not be checked.** | Try again; if it keeps happening, tell your administrator. |
| **That is one of the bundled patterns already: turn it on instead.** | You tried to add a pattern the product has; turn it back on in the list instead. |
| **An installation can add at most 100 patterns.** | Delete one you no longer need. |

![The bottom of Prompt-injection patterns as an administrator sees it: Add a pattern with a pattern that Studio refused and the reason in red under it, and Test a message with a message that would be refused: Blocked, direct_override, 90%, and the pattern it matched.](../../../../assets/screenshots/work-settings-security-patterns.png)
