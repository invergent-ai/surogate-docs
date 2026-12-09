---
title: Skill optimization
---

Skill optimization searches for a better `SKILL.md` for one of your skills, on its own. It runs the skill on a target agent, works out where it fell short, proposes edited versions, scores them and keeps the best.

<!-- summary -->
- **The live skill never changes** until you apply a candidate yourself.
- You pick a target agent, an optimizer model, a judge model and a search budget. Synthetic tasks are generated for you.
- Optionally, add a brief of what to improve and up to 10 cases the skill must pass. An edit that breaks a passing case is rejected.
- The run page shows every candidate, its diff against the baseline and the judge's scores.
- **APPLY BEST CANDIDATE** writes the skill and republishes every agent that uses it.

See [Skills](/develop/features/skills-and-experts/) for what a skill is. This page covers optimization runs. Skills built on the [Skill canvas](/develop/features/skill-canvas/) can't be optimized.

## Starting a run

![Starting an optimization run: target agent, workload source, optimizer and judge models, and the search budget](../../../../assets/screenshots/work-skill-optimize.png)

You start a run from a skill's **Optimize** dialog. The dialog fills in defaults from the server (`GET /api/skill-optimizations/defaults`). It asks for:

| Field | What it is |
|---|---|
| **Target agent** | The agent to optimize against. Only agents that have **this skill attached (as a non-expert)** are eligible. |
| **Workload source** | How tasks are produced. Currently **Teacher-generated synthetic tasks** (synthetic). |
| **Optimizer / task-generator model** | Model that generates tasks and proposes candidate edits. Defaults to the platform **Surogate** model when available. |
| **Judge model** | Model that scores rollouts. Also defaults to the **Surogate** model. |
| **Task count** | Number of synthetic tasks to generate (default 10, at least 4). |
| **Epochs** | Optimization epochs (default 2). |
| **Batch size** | Tasks per batch (default 5). |
| **Edit budget** | Max edits per step (default 4). |
| **Validation holdout** | Fraction of tasks held out to check each edit (default 0.2). At least 3 tasks are always held back, and at least 1 is left to train on. |
| **Slow update** | Toggle (on by default). |
| **Meta skill** | Toggle (on by default). It writes the optimiser's notes at the end of each epoch for the next one, so it is skipped after the first and the last epoch. |
| **Use the agent's soul and knowledge base** | Off by default. When ticked, the task writer, the judge and the optimiser see the agent's soul and the most relevant knowledge base excerpts, so tasks fit the team and the judge grades against the team's rules. Tick it when the agent's soul has rules the skill must follow. The skill's own stated scope (for example "chat only, no connected accounts") always wins over the soul's general rules. |

### What to improve, and cases it must pass

Below the **Test data** section, the switch **Add what to improve and cases it must pass** is off by default. A run with it off works exactly as before.

When it's on, **Start optimization** becomes **Next**, which opens a second page with **Back** and **Start optimization**.

- **Start** stays disabled until the page has a brief or at least one case, and while a case is open in its editor. The page says "Save or cancel the open case to start."
- **Back** keeps everything on the second page, an open case editor and the last upload's skipped tests included.

The second page has three parts.

<!-- cards -->
- **What should get better?** The skill's problems in plain sentences, typed or uploaded.
- **Cases it must pass.** Up to 10 cases, each with a request, optional replies and pass criteria.
- **Upload.** A tests file in the `TESTE-GENERALE.md` format, turned into cases.

#### What should get better?

- Type the problems, or upload them from a `.md` or `.txt` file.
- An uploaded file longer than the limit (8,000 characters) is refused with a message, and the text already there is kept.
- The task writer writes tasks, edge cases included, that test exactly these problems.
- The optimiser gets the text on every call, with the rule to fix the problems with real instructions, never by pasting the list into the skill.
- The judge never sees it. It grades against the reference answers and pass criteria.

#### Cases it must pass

**Add case** asks for:

| Field | What it is |
|---|---|
| Title | The case's name. |
| Request | The chat's first message. |
| Follow-up replies | Optional. Each has a "When" note and the reply the simulated colleague sends. |
| Pass criteria | One per line. |

**How replies are used.** The replies are used in order, one per agent turn. A turn that ends gets the next reply as written.

**When the agent asks a question**, the simulated colleague is shown the next reply and its "When" note, and decides whether the question is that reply's moment. If it is, it answers with the reply and the reply is used up. If not (the agent first asks which file, say), it answers from the task and the reply waits for its moment.

**When the chat ends.** Once the replies are used up, the chat ends at the agent's next turn end. A question before that is still answered. A case with no replies ends at the agent's first turn end.

So a case whose agent asks for a confirmation ("da") before it writes needs that reply added, or its chat ends before the write.

**Limits and editing.**

- Cases can be edited and removed.
- At most 10 cases per run.
- A case with a field over its limit (for example a pass criterion over 1,000 characters) is flagged in the list with the field and the limit. Start stays disabled until it is edited or removed.
- If the run has cases but no test folder, the page notes "These cases run without files."

#### Upload a tests file

**Upload** reads a tests file in the `TESTE-GENERALE.md` format:

| Part | How it's read |
|---|---|
| Test heading | `### Test <id>: <title>` |
| Prompt | The test's first block quote, with or without `**Prompt:**`, whatever the line before it says |
| Replies | The block quotes after the prompt, each after an instruction such as "When ... reply:" or "... send:" |
| Pass items | `- [ ]` or `- [x]` items. Ticks and the notes after an item, like "(yes, 17.11: ...)", are ignored |
| Continued quote | A block quote that follows another with only a blank line between continues it |

The rules for what becomes a case:

- Uploaded cases are checked against the same limits as typed ones.
- **Linked tests merge.** A test that continues another's chat ("same chat as A1", "same run as F2") is merged into that case: its replies become further turns and its pass items are added. In such a test, a first quote after a line ending "reply:" or "send:" is a reply.
- **Skipped tests.** A test with neither a prompt nor such a link, or with no pass items, is skipped and listed with the reason.
- **Section rules.** A sentence under a section heading, before its tests, of the form "Each passes only if ..." (or "Each test passes only if ...") is added as the last pass item of every test in that section. It is worded "Unless an item above says otherwise, it passes only if ...", so a test whose own item is the section's exception (E4 in `TESTE-GENERALE.md`, where asking is right) is judged by its own item.
- **No duplicates.** Uploading a file again does not add its cases twice: a case with the same title and request as one already listed is left out.
- A file with no tests says "No tests found in that file."

In the `TESTE-GENERALE.md` file, the merged case A1 + A2 has two replies: A2's change ("La observații pune „comandă 4417”.") and then "da". The chat lasts until the agent writes the row, so its last pass item can be checked. No reply needs adding in the editor.

#### How cases change the run

- **Saved with the run.** The cases are saved with the run's settings. When the run starts, each becomes one of the run's tasks with `source` `must_pass` and its criteria as the reference.
- **Always checked.** A case is checked with every edit, on top of the usual held-back tasks. It is also in every training step's batch, so the optimiser sees the chat and the judge's reasons when a case fails.
- **Left out of some checks.** The final check on the test tasks and the end-of-epoch samples (the slow update and the meta skill) do not include the cases.
- **Fresh files.** Each case chat gets its own fresh copy of the test folder, like every test chat.
- **Strict grading.** The judge passes a case only if every criterion is met, and its rationale names any criterion that failed.
- **Edge cases first.** The task writer marks its edge cases, and they fill the held-back tasks first (only with the switch on).
- **Longer chats.** A case chat may take at least its number of replies plus 5 moves (the usual cap is 20).

:::caution
**An edit that fails a case the original skill or the current best passed is rejected, whatever else it gains.**
:::

How that gate works:

- When the edit would be accepted on the other tasks (the broken cases left out), the case is first run once more with the edit. The edit is rejected only if it fails again.
- An edit rejected for another reason is not re-run.
- A case whose chat could not be set up with the edit (no result) counts as failed, and is re-run the same way.
- The candidate's rejection reason names the cases.
- Passing a case the original failed counts as passing one more task.

**The slow update is checked too.** The end-of-epoch slow update is normally written into the current and best skill whatever the scores. With must-pass cases, the slow-updated skill first runs the cases the original or best skill passed (with the same one re-run). If it still breaks one, the slow update is dropped and both skills stay as they were.

When the best skill differs from the current one, the same check runs on the best skill with the update. If only that breaks a case, the current skill gets the update and the best skill stays as it was.

**Run again.** **Run again with this config** brings the brief and the cases back. The **Config** pop-up shows "What should get better" (cut to three lines; click it to see all of it) and the number of must-pass cases.

The runs list tags such a run with **Brief** and **N must-pass**. The runs list gets only the number of cases (`must_pass_count`); the run's own page loads the cases.

### Tasks, acceptance and the runs list

**Tasks.** The tasks are phrased the way a real user would ask, without restating the skill's rules. About a third are edge cases: missing information, an unclear request, another language, or something outside the skill where the right move is to ask or say no.

**Concurrency.** A run has at most 8 test chats going at once; the others wait for a free place. This keeps a run inside one model endpoint's limits.

**Acceptance.** Click **START OPTIMIZATION**. An edit is accepted when it:

- passes more of the held-back tasks than the current skill, or
- passes the same ones with a clearly better quality score (at least 0.05 higher on average).

An edit that fails a held-back task the current skill passes is never accepted. If the skill isn't attached to the chosen agent, the run is rejected and you see the error.

**The runs list.** Runs are listed in the optimization runs table, showing **Status**, **Baseline** score, **Best** score and **Δ hard**. The list keeps refreshing while any run is still going. Click a row to open the run page.

Small tags next to the status show how a run was set up:

| Tag | Meaning |
|---|---|
| **Soul+KB** | The run used the soul and knowledge base |
| **Brief** | The run had a brief |
| **N must-pass** | The run had N must-pass cases |
| One per account (for example **OneDrive**) | An account the run used |

## Run page

`/studio/skills/$skillId/optimizations/$runId` shows a single run and polls every 5 seconds until it reaches a terminal state.

A banner reminds you that nothing has changed yet: *"Optimization has not changed the live skill. Applying a candidate writes it and republishes dependent agents."*

### Status timeline

The run advances through these stages:

`pending` → `preparing_workload` → `baseline_rollout` → `reflecting` → `candidate_rollout` → `gating` → `publishing_artifacts` → `completed`

Terminal states are `completed`, `failed`, and `cancelled`.

### When model calls fail

A run never ends as **Completed** after a provider failure that stops it. The table below lists what each failure does.

| What fails | What happens |
|---|---|
| A passing error from the optimizer, judge or task writer (rate limit, timeout, server error) | Retried with backoff. The optimizer waits up to about a minute in all, counting the time the failed calls took, and honours the provider's `Retry-After`. |
| The task writer's call, after retries | The run ends **Failed** with the provider's error message. |
| Every optimizer call of a step, or the provider refuses them (for example a blocked or wrong API key) | The run ends **Failed** with the provider's error message. |
| A single judge call | Only leaves its chat unscored (see below). |
| The agent's own model call, refused by the provider (for example a blocked key) | The run ends **Failed** at once, naming the provider's error. |
| The agent's own model call, for a passing reason (for example the provider was busy) | The run ends **Failed** after 3 chats in a row lost their call. A chat that answered resets the count, and a chat that lost its call counts as a failure. |
| A slow update or meta skill call, for another reason than a key or permission problem (for example a prompt too long for the model) | Skipped, and the run goes on. |

**Context window.** The judge's and the optimizer's prompts are fitted to their model's context window, which the run reads from the model's endpoint when it starts (32,768 tokens when the endpoint doesn't say). A long chat keeps its end and leaves out the middle, so a chat with many tool calls can't overflow the model.

**Unscored chats.** A chat whose grading fails (the judge's call failed) is not scored: it counts neither as a pass nor as a failure. A must-pass case is the exception: it counts as failed for the gate and the slow update check, as a case that could not be set up does.

If no chat of a batch could be graded, the run ends **Failed** with the judge's error when the judge refused the call (for example a bad key) or failed on more than one chat. A single passing failure (a timeout) only leaves that chat unscored.

A chat the agent runtime refuses to start is skipped the same way. The run ends **Failed** only if no chat could start.

**Cut-off answers.** An answer from the task writer or the judge that stops at its token limit is asked for once more with more room: up to 16,384 tokens, and at most half the model's context.

- If the task writer's answer is cut off again, the run ends **Failed** with "The model's answer was cut off at N tokens before it was complete". It doesn't go on with a partial or empty answer (for example "the task writer returned 0").
- A judge answer cut off again leaves that chat unscored.
- The task writer writes ten tasks per call, so a long task list isn't cut off.

**What a failed run keeps.** A failed run keeps the steps and candidates it recorded, and the best score found so far, so you can still inspect them on its run page. Its test chats still running are paused.

An edit its gate accepted before it stopped can still be applied (the confirmation says it skipped the final check). Otherwise, fix the cause and use **Run again with this config**.

### Header

The header shows the current status, the score summary **baseline → best**, and the **delta**.

| Control | What it does |
|---|---|
| **Config** | Opens how the run was set up: agent, skill version, soul and knowledge base, models, accounts and test folder, tasks and how many were held back, and the training settings. Values that differ from the defaults are shown in orange with "default: X". |
| **Run again with this config** | Opens the Optimize dialog filled in with the run's settings. |
| **APPLY BEST CANDIDATE** | Enabled once the run has ended with a best candidate: any best candidate of a `completed` run, or an accepted one of a `failed` or `cancelled` run (whose confirmation says it was checked only on the held-back tasks, not in a final check). |

### Candidate list (left)

Every candidate is listed: **Baseline** (iteration 0), then **Step 1**, **Step 2** and so on, each with its hard score.

- Accepted steps are marked **accepted**.
- Rejected ones show why they were rejected and the edit they tried.
- Select any candidate to inspect it.

### Detail (right)

For the selected candidate:

- **Diff vs baseline**: a line diff of the candidate's `SKILL.md` against the baseline, with the reflection summary above it.
- **Rollouts**: each rollout's **hard** and **soft** scores, any **failure modes**, and the judge's rationale.

## Applying the best candidate

Click **APPLY BEST CANDIDATE** on a run that has ended.

| Run state | What is applied |
|---|---|
| Completed | Its best candidate. |
| Failed or cancelled, with an edit its gate accepted before it stopped | The best accepted one. The confirmation says it was checked only on the held-back tasks, at that step, not in the final check. |
| Failed or cancelled, with no accepted edit | Nothing. The API answers `409`. |

A confirmation dialog shows the diff of the best candidate against the baseline and warns:

> This replaces the skill's text with the best version. Every agent that uses this skill switches to the new text.

Confirm to write the skill and republish the agents that use it. If you cancel, the live skill stays as it was.

## Deleting a run

**Delete run** on the page of a run that has ended removes the run for good: its steps, candidates, scores and test chats.

- Its test copies are deleted first.
- If a test copy or a test chat can't be deleted, the run is kept so you can try again.
- The skill isn't changed, even if you applied a candidate from the run.

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/skill-optimizations/runs` | Start a run (optional `brief` and `must_pass_cases`: `title`, `prompt`, `replies` of `when` and `text`, `criteria`; a blank reply or criterion is refused) |
| `GET` | `/api/skill-optimizations/runs?project_id=&skill_id=` | List runs (each with `must_pass_count`; `must_pass_cases` is empty here) |
| `GET` | `/api/skill-optimizations/runs/{runId}` | Run detail, including its settings (`run_config`, models, folder) |
| `GET` | `/api/skill-optimizations/defaults` | The defaults a new run starts from, and `case_limits` (the most cases per run, replies and criteria per case, and the longest brief, title, request, reply, "When" note and criterion) |
| `GET` | `/api/skill-optimizations/runs/{runId}/candidates` | Candidates |
| `GET` | `/api/skill-optimizations/runs/{runId}/rollouts` | Rollouts |
| `POST` | `/api/skill-optimizations/runs/{runId}/cancel` | Cancel |
| `POST` | `/api/skill-optimizations/runs/{runId}/apply-best` | Apply best candidate |
| `DELETE` | `/api/skill-optimizations/runs/{runId}` | Delete a run that has ended, with its test copies and chats (`409` while it's going, or when a copy or chat can't be deleted) |
