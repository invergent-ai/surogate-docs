---
title: Goals (`/goal`)
---

`/goal` is a slash command you type in the chat composer. Use it when you want the agent to **keep working until it reaches a specific outcome**, rather than answer one question and stop.

## The basic shape

![The Missions page tracks the goals and missions an agent is working toward](../../../../assets/screenshots/work-missions.png)

In any chat session, type:

```
/goal Fix every failing test in tests/ and report the command that passes
```

Press Enter. Then:

1. The agent saves the goal on the session.
2. It starts working on it as if you'd asked normally.
3. After each final response, a **separate evaluator LLM** reads the response and decides whether it satisfies the goal.
4. If it doesn't, the evaluator's feedback becomes the next prompt and the agent keeps going.

By default this repeats for up to 20 iterations, then stops.

## Adding a rubric (recommended)

The evaluator does a much better job when you give it concrete acceptance criteria:

```
/goal Build a DCF model for Costco

Rubric:
- Produces an .xlsx file
- Uses five years of historical revenue
- Includes WACC and terminal value assumptions
- Includes a sensitivity analysis
- Final response names the generated file
```

Write rubric items as **observable outcomes**, things the evaluator can check in the response. Bad: "try hard to test everything." Good: "the final response includes the passing pytest command."

## Verdicts

After every assistant turn, the evaluator returns one of these verdicts:

| Verdict | What happens |
|---|---|
| `satisfied` | The goal stops. The rubric is met, with concrete evidence. |
| `needs_revision` | Another turn is queued and the iteration count goes up by one. |
| `blocked` | The goal stops. The agent says it needs outside input it can't get. |
| `failed` | The goal stops. The rubric can't be met. |

The evaluator is told to require **concrete evidence**, such as a file excerpt, an output line or a test command result, before it says `satisfied`. A vague claim like "all requirements met" gets `needs_revision`, and the agent keeps working.

If the evaluator itself fails (a provider error, or a verdict that comes back empty or unreadable), the goal falls back to `needs_revision` and the agent carries on, so a single hiccup never ends a run early. After three unreadable verdicts in a row, the goal pauses itself. `/goal resume` starts it again.

## Controlling a running goal

```
/goal status        # See current goal, iteration, last verdict
/goal pause         # Stop automatic continuation. Saved goal stays.
/goal resume        # Continue after pause.
/goal clear         # Remove the goal.
```

Each session can have only **one goal** at a time. While a goal is active, sending `/goal <new text>` is rejected. Pause or clear the current goal first.

A session also allows only **one evaluator loop**, so `/goal` and `/mission` can't both run in the same chat. The block works both ways. You can't start a `/goal` while a mission is active or paused, and you can't start a [`/mission`](/work/tools/missions/) while a goal is set, whether it is active *or* paused. To switch, clear the goal (`/goal clear`) or cancel the mission (`/mission cancel`) first, or start the other one in a new chat.

## Iteration budget

The default is 20 turns. When they run out, the status becomes `max_iterations_reached`. Use `/goal resume` to give it more turns, or `/goal clear` to stop.

## When NOT to use `/goal`

- One-off questions ("what's the refund policy?"): `/goal` adds overhead for no benefit.
- Exploration ("help me brainstorm names"): there is no fixed outcome to judge against.
- Work you want to steer yourself turn by turn: `/goal` keeps the agent working on its own.

## `/loop` — for recurring work

`/loop` is a close relative of `/goal`. It schedules a prompt to run again and again:

```
/loop 5m /babysit-prs             # every 5 minutes, run the babysit-prs skill
/loop every 1 minute get btc price
/loop check deploys every 20m
/loop check queue health           # no interval = dynamic, agent picks
```

- With a fixed interval, the loop expires after 3 days.
- With no interval (dynamic), the agent picks a delay of between 60s and 1h after each run, and the loop expires after 7 days.

Manage your loops with `/loop list` and `/loop cancel <id>`.

## What's next

Other conversation tools: [Copilot](/work/tools/copilot/), [Inbox](/work/tools/inbox/).
