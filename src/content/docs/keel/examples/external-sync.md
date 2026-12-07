---
title: 'Example: external sync'
sidebar:
  label: External sync
---

A process can start by itself, every hour for example, ask another system what is new, and open a case for each answer. The example below does that for a public notice service: it looks for notices that mention certain keywords, and a person reviews each one in a case.

Use it as a pattern whenever something outside Keel has to be watched: new filings, new files in a folder, new rows in another system.

## What it does

1. **Every hour** the process starts on its own. It asks no one for anything.
2. **Ask the service what is new** calls the service with the keywords `insolvency,bankruptcy` and a limit of 100 notices.
3. **Anything new?** looks at the answer. With nothing, the process ends.
4. Otherwise **Start a case for the finding** runs once for each notice and opens a **Monitored case** with the notice in it. The cases wait in the queue `monitoring`, where a person reviews them. The process does not wait for the cases to finish.

## Setting it up

1. Publish the example's files in your project: the process, its connection `portal` and the case type **Monitored case**. Your administrator can install them.
2. Open the process's **Connections** tab, then set the address of the service and give the connection its credential, a bearer key.
3. Make sure the queue `monitoring` exists and has members. It is part of the example's files.
4. To change the keywords or the interval, pick the task **Ask the service what is new**, or the start event **Every hour**, change the setting and publish the process again. A different interval starts the schedule over from the moment of the publish.

## When something goes wrong

- **The service is down or answers with an error.** The instance stops at the call with an incident. A supervisor retries it from the instance's page, as for any [service task](/keel/builder/steps/). The next hour's start is skipped while that instance runs, so a service that is down for a day does not leave 24 instances behind.
- **The service answers with more than 100 notices.** The step fails, because a step runs at most 100 times. Narrow the keywords.
- **A notice shows up in two runs.** The process keeps nothing between runs: the service has to hand over each notice once, or you get two cases.

## What this example does not do

It only opens cases. Telling a case that is already open about a new notice needs more steps: an event in the case type, a field to find the case by, and a call for each notice to look the case up first. It is not part of the example.

To build your own, see [Starting by itself](/keel/processes/#starting-by-itself) and [the process's own start event](/keel/builder/processes/).
