---
title: Logic flows
description: The files of a logic flow, its contract and its tests, and how an action list calls a flow.
---

This page is the configuration behind [Logic flows](/portal/sites/flows/). Go there for what a flow is, how you call and test one, and what administrators see in the console.

## A flow

A flow lives in `flows/<id>.yaml`, where the id uses lower-case letters, digits and hyphens. See [A flow's file](#a-flows-file) for a full example.

**Inputs and outputs** are names with a type: `text`, `number`, `integer`, `boolean`, `list`, `object` or `any`. Add `optional: true` to one that can be left out. A flow can have up to 32 of each.

**Steps** have names, and the flow begins at the one `start` names. Each step is one of:
- `actions`: runs an action list, then goes to `next`;
- `decide`: goes to the first `when` whose `if` is true, or to `otherwise` if none is;
- `end`: returns the outputs, each worked out with an expression.

A flow can have up to 100 steps. Every step must be reachable from the start, and at least one end must be reachable. Each end sets every output that isn't optional.

Expressions in a flow can read `inputs`, `user`, `site`, `locale`, `now`, `vars`, and [named values](/portal/sites/values/) as `values.<name>`. A flow can't show the person a message, send them elsewhere or stop its caller's run. Only the action list that calls it can do those things.

## A flow's file

Here is `flows/price-with-vat.yaml`, with its tests at the end:

```yaml
name:
  ro: Preț cu TVA
  en: Price with VAT
inputs:
  amount: { type: number }
  vip: { type: boolean, optional: true }
outputs:
  total: { type: number }
start: check
steps:
  check:
    type: decide
    when:
      - if: has(inputs.vip) && inputs.vip
        go: free
    otherwise: compute
  compute:
    type: actions
    actions:
      - type: set
        values:
          total: inputs.amount * values.vatRate
    next: done
  done:
    type: end
    outputs:
      total: vars.total
  free:
    type: end
    outputs:
      total: "0.0"
tests:
  - name: plain
    inputs: { amount: 100 }
    expect: { outputs: { total: 119 } }
  - name: vip
    inputs: { amount: 100, vip: true }
    expect: { outputs: { total: 0 } }
```

- `name`: the flow's name, in both languages.
- `inputs` and `outputs`: names with a `type`. Add `optional: true` to an input that can be left out.
- `start`: the step the flow begins at.
- `steps`: each under its name, with a `type` of `actions`, `decide` or `end`. A `decide` step has `when` (each with `if` and `go`) and `otherwise`. An `actions` step has `actions` and `next`. An `end` step has `outputs`.
- `tests`: each with a `name`, its `inputs` and what it expects.

## Call a flow

An action list calls a flow with `callFlow` (see [Call a flow from an action list](#call-a-flow-from-an-action-list)), and the outputs land in `vars.<into>`. When the call runs, the portal checks the inputs against the flow's types. If the flow fails, the calling action fails with the message `Flow <id>: …`, which its `onError` can catch. Flows can call other flows, up to 8 deep. A flow's steps count toward the run's limit of 10 seconds and 10,000 steps.

## Call a flow from an action list

In an action list, such as a form's `actions`:

```yaml
- type: callFlow
  flow: price-with-vat
  inputs:
    amount: form.amount
  into: price
- type: message
  text:
    ro: "De plată: {{ vars.price.total }} lei"
    en: "To pay: {{ vars.price.total }} lei"
```

- `flow`: the flow's id.
- `inputs`: each input, as an expression.
- `into`: where the outputs land, as `vars.<into>`.

## Contracts

A contract is a shared set of inputs and outputs, kept in `contracts/<id>.yaml` (see [A contract](#a-contract)).

A flow that says `implements: pricing` takes the contract's inputs and outputs and doesn't write its own. A caller can then choose among the contract's flows with an expression: `pick` gives a flow's id. If the flow it names doesn't implement the contract, the action fails and no other flow runs in its place.

## A contract

In `contracts/<id>.yaml`:

```yaml
name:
  ro: Preț
  en: Pricing
inputs:
  amount: { type: number }
outputs:
  total: { type: number }
```

A caller picks one of the contract's flows with an expression:

```yaml
- type: callFlow
  contract: pricing
  pick: '"price-" + form.plan'
  inputs:
    amount: form.amount
  into: price
```

- `contract`: the contract's id.
- `pick`: an expression that gives the id of a flow that implements it.

## Tests

A flow carries its own tests, up to 50. Each test has a `name`, the `inputs` to run with, and what it expects:
- `expect: { outputs: { … } }`: each listed output must match exactly;
- `expect: { fails: true }`: the flow must fail.

For a flow that reads the person, a test can also give a `user`, with `id`, `name`, `email` and `roles`.

A test never reaches outside the portal. Its `mocks` answer the flow's web calls, and its emails are listed, never sent ([In tests](/portal/sites/connectors/#in-tests)). It doesn't touch the portal's files or content either:
- `files: { <folder>: { <name>: <text> } }` gives the test its own folders;
- `values: { <name>: <value> }` sets named values for the test;
- a collection value the test doesn't give is left out.

Every value the flow reads is worked out afresh for the test. A test that runs out of time fails, whatever it expects.

Tests run from the console, under [Flows](/portal/console/flows/), and whenever you [check a site](/portal/developer/check-a-site/), which reports each failing test against its flow. Add `--no-flow-tests` to skip them.
