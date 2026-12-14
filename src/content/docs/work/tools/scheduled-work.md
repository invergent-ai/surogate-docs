---
title: Scheduled work
---

The **Scheduled work** page lists the runs an agent repeats on a schedule: the loops you set up with the `/loop` slash command.

Open it from the agent's left navigation (**Scheduled work**, in the Sessions group) or go to `/work/agents/<agentId>/scheduled-work`. The link only appears when loops are enabled for the agent.

## How recurring work is configured

You can create a schedule here with **New schedule** (see [Manage a schedule](#manage-a-schedule)), or from a chat with `/loop` (see the `/loop` section of [Goals](/work/tools/goals/)):

```
/loop 5m /babysit-prs             # every 5 minutes, run the babysit-prs skill
/loop every 1 minute get btc price
/loop check queue health          # no interval = dynamic, the agent picks the delay
```

Each `/loop` becomes a row on this page. Come here to review your schedules, see when they run next, and pause, edit or cancel them.

### Who can create a loop

A loop needs an owner that outlives the chat, so `/loop` only works for a signed-in user or an API service account. Anonymous sessions, such as website-widget visitors, are refused.

Every schedule belongs to your organisation, to the principal that created it, and to the agent it was created on. `/loop list` and `/loop cancel <id>` only reach your own loops on that agent.

### Writing the interval

You can put the interval before the prompt (`/loop 5m check deploys`), after it (`/loop check deploys every 20m`), or spell it out (`/loop every 1 minute get btc price`). Four units are accepted:

| Unit | Example | How it actually runs |
|---|---|---|
| Seconds (`s`) | `/loop 30s …` | Rounded **up** to whole minutes, because a loop can run at most once a minute. |
| Minutes (`m`) | `/loop 5m …` | Under an hour, snapped to the nearest cadence that divides evenly into an hour (1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, or the full hour). So `7m` becomes every 6 minutes and `50m` becomes hourly. An hour or more rounds up to whole hours, so `90m` becomes every 2 hours. |
| Hours (`h`) | `/loop 6h …` | Runs on the hour. Over 23 hours, rounds up to whole days. |
| Days (`d`) | `/loop 2d …` | Runs at midnight, every N days. |

If your cadence is adjusted, the confirmation tells you: "Requested cadence: …; using …". Check it rather than assuming the exact interval you typed was kept.

### Prompt safety check

The prompt is checked before the schedule is saved. Prompts with prompt-injection phrasing, invisible Unicode, commands that try to leak secrets, or destructive shell commands are refused straight away, so they are never saved and re-run on every tick. Reword the prompt and send `/loop` again.

## Layout

![The Scheduled work page: a weekly schedule with its next runs, and the Runs, Run now, Pause, Edit and Cancel actions](../../../../assets/screenshots/work-scheduled-work.png)

The page has a header with an **ACTIVE** / **HISTORY** toggle, above a table of schedules.

| Column | What it shows |
|---|---|
| **NAME** | The schedule's name, or the prompt if it has no name. |
| **INTERVAL** | How often a fixed schedule runs (for example, an interval), or **Dynamic** for loops where the agent picks the timing. |
| **NEXT RUN** | When the next run is due. Dynamic loops show an approximate ("~") time. |
| **EXPIRES** | When the schedule expires, if it has an expiry. |
| **STATUS** | Active, Paused, Completed, or Failed. |
| _(action)_ | A **Cancel** button on active and paused rows. |

The table refreshes every few seconds.

## Active vs. History

The **ACTIVE** / **HISTORY** toggle filters the table:

| View | Shows |
|---|---|
| **ACTIVE** | Schedules that are active or paused. |
| **HISTORY** | Completed, cancelled and failed schedules. |

When a view is empty, the page shows a clock icon and a message. In **ACTIVE** it reads "No scheduled work" with the hint "Set up recurring work with /loop in any chat." In **HISTORY** it reads "No past runs" with the hint "Completed and cancelled schedules show up here."

## Manage a schedule

Editors see these buttons on each live schedule:

| Button | What it does |
|---|---|
| **Run now** | Starts an extra run straight away. Shown only on an active schedule |
| **Pause** / **Resume** | **Pause** stops the runs until you resume. **Resume** picks up from the next run after now |
| **Edit** | Opens the **Edit schedule** drawer, where you change the name, **What to do**, when it runs, the time zone, the **Browser login** and the **Run time limit** |
| **Cancel** | Ends the schedule for good |

**New schedule** opens the same drawer empty, and **Create schedule** saves it. **Browser login** picks the saved login the runs browse with. The agent's own logins work for anyone, and yours only for schedules you made. The runtime also lets a schedule run with a login someone shared with the agent, named by its profile ID (see [Browser Profiles](/work/settings/profile/#browser-profiles)). The drawer lists only the agent's logins and yours. **Run time limit** is in minutes. A run still going after it is stopped and counted as failed, and an empty field uses the default, 2 hours.

The agent can do the same from a chat. Its `cron_pause`, `cron_resume`, `cron_run_now` and `cron_update` tools pause, resume, run and change a schedule, and `cron_get` reads one in full. The agent asks you before it changes a schedule.

## Interval vs. dynamic, and expiry

There are two kinds of schedule, and they expire at different times:

- **Fixed-interval** schedules run on a set cadence (for example, every 5 minutes) and expire after **3 days**.
- **Dynamic** schedules are the ones where you gave no interval, so the agent picks the delay between runs. They expire after **7 days**.

A note at the bottom of the table repeats this: "Fixed-interval schedules expire after 3 days; dynamic (agent-picked) schedules after 7. Cancel anytime."

## Cancelling a schedule

1. Open the **Scheduled work** page and stay on **ACTIVE**.
2. Find the schedule's row.
3. Click **Cancel** at the right of the row. It shows "Cancelling…" while it works, and then the schedule moves to **HISTORY**.

You can also manage loops from the chat with `/loop list` and `/loop cancel <id>`.

An outside app can list an agent's scheduled work with an [app token](/develop/reference/app-tokens/) that holds the `scheduled-work:read` scope.
