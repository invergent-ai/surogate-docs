---
title: Logic flows
description: Short server logic with typed inputs and outputs, decisions and tests; called from action lists, by name or by contract.
---

A logic flow is a short piece of server logic: typed inputs go in, its steps run, and typed outputs come out.

An [action list](/portal/sites/actions/) calls a flow and gets the outputs back straight away. That is also the limit of what a flow is for: anything that waits for a person, a timer or an outside event is not a flow.

## What people see

Flows have no page of their own. A person only sees what the form, job or endpoint that called the flow does with its outputs.

Administrators see the portal's flows under [Flows](/portal/console/flows/) in the console, with each flow's inputs and outputs. **Run tests** runs the flow's tests and shows whether each one passed or failed:

![The Flows page with New value, New contract and New flow: the flow "Building permit fee" with its inputs and outputs, Edit, four tests marked Passed, and under Named values the permit fee rate, values.cotaTaxa, an expression kept for the whole portal for 3,600 seconds, with Edit.](../../../../assets/screenshots/portal-flows-tests.png)

## A flow

A flow has a name and an id made of lower-case letters, digits and hyphens. You make and change flows in the console, under [Flows](/portal/console/flows/#make-or-change-a-flow). Developers can also write them in the site's configuration: see [Developer: Logic flows](/portal/developer/flows/#a-flow).

**Inputs and outputs** are names with a type: `text`, `number`, `integer`, `boolean`, `list`, `object` or `any`. An input can be optional, so the caller may leave it out. A flow has at most 32 inputs and 32 outputs.

**Steps** have names, and the flow begins at its start step. Each step is one of these:
- a step that runs an action list, then moves to the next step;
- a decision, which goes to the first condition that holds, or to the step it names for when none does;
- an end, which gives the outputs, each worked out with an expression.

A flow has at most 100 steps. Every step must be reachable from the start, and at least one end must be reachable. Each end sets every output that isn't optional.

Expressions in a flow can read the flow's inputs, the person, the site, the language, the time, whatever earlier steps kept, and [named values](/portal/sites/values/). A flow can't show the person a message, send them elsewhere, or stop the run that called it. Only the calling list can do those things.

## Call a flow

An action list calls a flow by its id and keeps its outputs for the actions that follow. The inputs are checked against the flow's types when the call runs. If the flow fails, the calling action fails with the message `Flow <id>: …`, and the list's error handling can catch it. Flows can call other flows, up to 8 deep. A flow's steps count toward the 10 seconds and 10,000 steps a run may use.

In the console, **Run a logic flow** calls a flow from any action list: a form's [steps](/portal/console/forms/#steps), an endpoint's or a job's actions, or another flow. Developers can also write the call in the site's configuration: see [Developer: Logic flows](/portal/developer/flows/#call-a-flow).

## Contracts

A contract is a shared set of inputs and outputs. When a flow implements a contract, it takes the contract's inputs and outputs instead of declaring its own. A caller can then choose among the contract's flows with an expression that gives a flow's id. If the chosen flow doesn't implement the contract, the action fails and no other flow runs.

You make and change contracts in the console, under [Flows](/portal/console/flows/#make-or-change-a-contract). A flow follows one under **Follows a contract**. Developers can also write them in the site's configuration: see [Developer: Logic flows](/portal/developer/flows/#contracts).

## Tests

A flow carries its own tests, up to 50. Each test has a name, the inputs to run with, and what it expects:
- the outputs, where each one listed must match exactly;
- or a failure, where the flow must fail.

For a flow that reads the person, a test can also supply one, with an id, a name, an email and roles. A test never reaches outside: it supplies the answers to the flow's web calls, and its emails are listed, never sent ([In tests](/portal/sites/connectors/#in-tests)). It never touches the portal's files or content either:
- it supplies test folders of its own, holding text files;
- it supplies named values with their value for the test;
- a collection value the test doesn't supply is left out. Every value the flow reads is worked out afresh for the test. A test that runs out of time fails, whatever it expects.

Tests run from the console, under [Flows](/portal/console/flows/), and whenever a site is [checked](/portal/developer/check-a-site/), where each failing test is reported against its flow. You write the tests together with the flow, on its **Tests** tab: see [Make or change a flow](/portal/console/flows/#make-or-change-a-flow). Developers can also write them in the site's configuration: see [Developer: Logic flows](/portal/developer/flows/#tests).
