---
title: Missions
---

The **Missions** page shows every goal your agent is working toward in one place: the runs you start with the `/goal` and `/mission` slash commands.

Open it from the agent's left navigation (**Missions**, in the Sessions group) or go to `/work/agents/<agentId>/missions`. The **Missions** link only appears when missions are enabled for the agent.

## What a mission is

A mission is a saved goal that the agent keeps working on until an evaluator decides it has been met. You don't create missions on this page. You start one from a chat with `/goal` or `/mission` (see [Goals](/work/tools/goals/)), and then come here to watch and manage it.

## Layout

![The Missions page, listing the goals and missions an agent is working toward](../../../../assets/screenshots/work-missions.png)

The page has a header and two panes:

- **Header**: the title "Missions" with a subtitle, and an **ACTIVE** / **HISTORY** toggle on the right.
- **Left list**: one row per mission, showing the mission description, when it was last updated, a status badge and the agent name.
- **Right pane**: the full dashboard for the selected mission. From here you can open the transcript of the session the mission ran in.

The newest mission is selected for you, so the dashboard is never blank while you have missions. Click another row to switch the dashboard to that mission. The list refreshes every few seconds.

## Active vs. History

The **ACTIVE** / **HISTORY** toggle filters the list:

| View | Shows |
|---|---|
| **ACTIVE** | Missions that are still running, paused or blocked. A blocked mission needs a person, so it stays here where you'll see it. |
| **HISTORY** | Missions that finished or were cancelled. |

If the current view has no missions, you see an empty state. In **ACTIVE** it reads "No missions yet" with the hint "Start one with /goal or /mission in any chat." In **HISTORY** it reads "No past missions" with the hint "Finished and cancelled missions show up here."

## Mission status

Each mission row carries a status badge:

| Status | Meaning |
|---|---|
| **Running · _n_/_max_** | Working now. Shows the current iteration out of the maximum. |
| **Needs revision** | The last evaluation asked for another pass. |
| **Paused** | Automatic continuation is stopped, but the mission is kept. A mission also pauses **itself** when the evaluator returns unreadable output three times in a row, when its token budget runs out, or when it is [waiting for you to accept or reject a new rubric](#when-the-rubric-is-the-problem). |
| **Satisfied** | The goal was met. |
| **Blocked** | Stopped because the agent needs outside input it can't get. The evaluator is also told to return this rather than repeat the same guidance round after round, so *Blocked* can mean the run was going in circles. A coordinator that stops responding is marked blocked too, after three unanswered nudges. Before settling on *Blocked*, the evaluator may [propose a new rubric](#when-the-rubric-is-the-problem) instead. |
| **Failed** | Stopped because the goal was judged unreachable. |
| **Max iterations** | The iteration budget ran out. |
| **Cancelled** | The mission was cancelled. |

Running, needs-revision, paused and blocked missions count as **active**. Everything else is **history**.

## How a mission is judged

A run started with `/mission` **must** include a `Rubric:` block. If it doesn't, the command is rejected with "missing Rubric: block" and no mission is created. `/goal` is more forgiving: the rubric is optional and falls back to a generic default.

The evaluator grades evidence, not prose. It sees the agent's latest reply, but only the reports from agents the mission started count as evidence. So write the rubric against something the work can measure and report: "satisfied when a verifier reports 0 failing tests", not "satisfied when the code is clean". If the mission started agents and none of them completed, a *satisfied* verdict is downgraded to *needs revision*. The platform records each agent's status, so the coordinator can't simply claim it. A mission that started no agents at all is exempt from this rule.

The evaluator doesn't read every reply, either. It runs when one of the mission's agents finishes, or when the agent explicitly marks the objective complete. It never runs while one of the mission's agents is still working, and it runs at most once every 30 seconds per mission. So if a mission sits on the same iteration for a while, its agents are usually still busy; it isn't stuck. Runs started with `/goal` work differently: there the evaluator reads every final response (see [Goals](/work/tools/goals/)).

## Starting and tracking a mission

1. In any chat with the agent, type `/goal <what you want>` (or `/mission …`) and press Enter. See [How a mission is judged](#how-a-mission-is-judged) for what a `/mission` rubric needs. `/mission` requires a signed-in user or a service-account session, so anonymous visitors using the website widget can't own one.
2. Open the **Missions** page. Your new mission appears at the top of the **ACTIVE** list.
3. Click the mission to open its dashboard on the right. There you can follow its progress and open the session transcript behind it.
4. When the mission is satisfied, blocked, failed or cancelled, or hits its iteration cap, it moves to **HISTORY**.

## Control commands

You steer missions from the chat, not from this page. Which commands you can use depends on which command started the run:

| Command | Effect |
|---|---|
| `/mission` or `/mission status` | Shows the status, current iteration and latest verdict. |
| `/mission pause [reason]` | Stops automatic continuation. Agents that are already running keep going. |
| `/mission resume` | Resumes a paused mission and wakes the agent. |
| `/mission cancel [reason]` | Ends the mission. Running agents finish what they're doing, but their reports are no longer graded. |
| `/mission cancel --cascade [reason]` | Ends the mission **and** stops every agent still running, with the agents it started. |
| `/mission budget <count>` | Sets or changes the token ceiling. The reply shows the new ceiling and how much has already been spent. |
| `/mission budget none` | Removes the ceiling (`off`, `clear` and `unlimited` also work). |
| `/mission accept` | Approves a [proposed rubric](#when-the-rubric-is-the-problem) and puts the mission back to work. |
| `/mission reject [reason]` | Turns the proposal down. The mission ends with the verdict that was waiting behind it. |

A run started with `/goal` uses `/goal status`, `/goal pause`, `/goal resume` and `/goal clear` instead.

The two sets of commands don't share verbs: `/mission` has no `clear`, `/goal` has no `cancel`, and `accept` / `reject` only exist for `/mission`. A verb the command doesn't recognise is read as the text of a *new* run. So `/mission clear` fails with a missing-rubric error, and `/goal cancel` would start a goal called "cancel".

## When the rubric is the problem

Sometimes a mission stalls because the **rubric was written wrong**, even though the work itself is fine. The rubric might ask for a file the build never produces, contradict itself, or name something you never asked for. No amount of work can satisfy a rubric like that.

When the evaluator is about to end a mission as *Blocked* or *Failed* and decides the rubric itself is at fault, it can propose a replacement instead of giving up. The mission **pauses** and the agent shows you three things: your current rubric, the proposed one, and the evidence from the finished work that led to the proposal. While it waits, nothing is graded and no evaluator time is spent.

Then you decide:

| You type | What happens |
|---|---|
| `/mission accept` | The proposed rubric replaces the old one and the mission resumes. Work already done still counts, so the mission doesn't start over. |
| `/mission reject [reason]` | The proposal is declined and the mission ends with the verdict it was holding (*Blocked* or *Failed*). Your reason is recorded. |
| `/mission resume` | Also declines the proposal, but puts the mission back to work against the **original** rubric. |

Three rules stop this from becoming a way for the agent to grade itself:

- **Only the evaluator writes the proposed rubric.** The agent passes it to you word for word and can't change a single character of what `/mission accept` commits.
- **Only you approve it.** Nothing approves it automatically. The mission stays paused until you answer.
- **What you originally asked for never changes.** Only the rubric, meaning how the work is checked, can be amended. A mission accepts at most **two** amendments in its lifetime, so it can't negotiate its way down to something trivially easy.

Accepting doesn't give the mission extra room. Its iteration count carries over, so a mission that used up most of its budget chasing the wrong target may need `/mission budget` to finish the job.

## The token budget

You can cap how many tokens a `/mission` may spend. Set the cap when you start the run, with a `Budget:` line on its own line in the command body, or at any time later with `/mission budget <count>`:

```
/mission Audit every test file for tests that pass for the wrong reason.

Budget: 20M
Rubric: an agent has reported on every directory under tests/, and each finding
names a file, a test, and a demonstrated reason the test is vacuous.
```

Write the count the way you'd say it: `20M`, `500k`, `1.5M`, `2_000_000`, or a plain number. A count that can't be read is rejected, so a typo never quietly means "no ceiling". The budget covers the whole run: the coordinating session, every one of the mission's agents, and the agents those agents started. It counts the tokens those sessions actually used.

When the budget runs out, the mission **pauses** at the next judging point. It is never cut off halfway through. To carry on, raise the ceiling with `/mission budget <count>` and then run `/mission resume`. Without a `Budget:` line, the mission has no token limit.

See [Slash commands](/work/tools/commands/) for the rest of the commands.
