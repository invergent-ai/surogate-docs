---
title: 'Example: ad-hoc circuit'
sidebar:
  label: Ad-hoc circuit
---

An ad-hoc circuit sends a document, or any piece of work, through several levels that the person who starts it chooses. Each level has an operation and the people or groups it asks. The levels run in order. A refusal at an approval stops the circuit and marks it **Rejected**.

Use it when the route is not the same every time: this contract needs an opinion from two colleagues, then an approval from Legal, then a note to Finance, and the next one needs something else.

## What a level does

Each level has one operation, and asks the people and the groups you pick, all at once. The next level starts when every one of them has answered.

| Operation | What each person or group is asked | Stops the circuit? |
|---|---|---|
| **Approval** | **Approve the document**, with **Approve** or **Reject**. | **Reject** does: the circuit ends at once. |
| **Opinion** | **Give an opinion**, with **Favorable** or **Unfavorable**. | No. Every opinion is kept. |
| **Receipt** | **Confirm receipt**, with **Received**. | No. |
| **For information** | **Take note**: a task each person or group can finish when they have read it. | No. The circuit does not wait for it. |

A group is a queue. Its task waits in the queue, and one member of the group does it for the whole group.

## Starting a circuit

From the business app, press **New process** on the [Processes](/keel/business/processes/#starting-a-process) page and pick **Ad-hoc circuit**. The form asks one thing: **Who defines the circuit**, the person who will choose the levels. Pick yourself, or someone else, and press **Start**.

From a document in the document system, use the document's action to start a circuit. The document is linked to the circuit from the start, and the document system opens the circuit's page in the business app. Only the circuit's own page lists the document: a level's page names its circuit under **Started by**.

## Defining the levels

The person who defines the circuit finds **Your task · Define the circuit** on the circuit's page and in **Work**. Its form shows **Levels** as rows:

1. Press **Add** for each level.
2. Pick the **Operation**.
3. Tick the **People** and the **Groups** the level asks. A level may ask only people, only groups, or both.
4. Use **Move up** and **Move down** to put the levels in the order they run in, and **Remove** to take one away.
5. Choose **Done** and press **Submit**.

A level asks at most 100 people and 100 groups, and a circuit has at most 100 levels: the form refuses more when you submit it. A level that asks no one ends at once. A circuit with no level ends as soon as it is defined.

## How the circuit runs

The circuit's page lists each level under **Processes it called**, one after another, as the level before it ends. Open a level to see who has answered and who has not. The people and groups of a level find their task in **Work**, with the circuit's name and number.

When someone rejects at an approval, the tasks the other people and groups of that level were still asked are withdrawn. No later level starts, and the circuit ends, with a red **Rejected** label that says which task ended with which outcome. The builder marks which outcomes count as a rejection: see [Allowed outcomes](/keel/builder/steps/#allowed-outcomes).

The circuit does not mark the document as rejected in the document system. If the document could not be linked, a task **The document could not be linked** goes to the queue named **circuit** before anyone defines the circuit; add the document by hand from the circuit's page. A person who is not on the staff, and a group whose queue does not exist, leave their task in that queue with no one, where any member of the queue does it. The same goes for the person who defines the circuit.

## Setting it up

In Keel Builder, a builder uploads the three process files of the circuit, **Ad-hoc circuit**, **Circuit level** and **Circuit notice**, in one draft and publishes them together, since the first calls the other two. The builder also:

- creates the queue **circuit**, where tasks go that have no one to go to, and a queue for each group the circuits may ask;
- connects the circuit to the document system, as for any process that calls it, and gives the connection its credential;
- names the document types the circuit takes, in the process's panel, when the document system should only start it from some types of document.
