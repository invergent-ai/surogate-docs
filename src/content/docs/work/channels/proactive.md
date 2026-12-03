---
title: Proactive engagement
---

Your agent can do more than answer when someone speaks to it. It can build context from everything said in a channel and, when it is confident a message will help, speak up on its own.

These behaviors live under SUROGATE MATE and are configured per channel. For now they work on [Slack](/work/channels/slack): open the agent's Slack channel and find the SUROGATE MATE section. Its toggles set the agent-level default for every Slack channel the agent is in, and individual channels can override that default.

## The settings

![Surogate Mate on the Slack Manage screen: follow-the-channel and ambient mode](../../../../assets/screenshots/work-channel-slack-mate.png)

| Setting | UI label | What it does |
|---|---|---|
| `follow_enabled` | FOLLOW THE CHANNEL | Build durable context from *all* channel activity, not just messages that @mention the agent. |
| `ambient_enabled` | AMBIENT MODE | Let the agent take initiative and post on its own when it is confident it is worth it. |
| `digest_enabled` | (none) | Stores a preference (with an optional schedule) for periodic digests. See the note below. |

All three are off by default. You turn them on per channel in the SUROGATE MATE settings.

## Follow the channel

With FOLLOW on, the agent reads all of the channel's activity, including messages that don't mention it, and folds it into durable context. Because the agent has been "listening", anyone can pick up a thread and the agent already knows the background. Without it, the agent knows only the messages addressed to it.

Follow only builds context. On its own it never makes the agent speak up unprompted. For that, turn on Ambient mode.

## Ambient mode

With AMBIENT on, the agent reviews a followed channel every so often and decides whether to post. It might nudge a quiet thread, follow up on a task someone handed off, or point out something relevant. It stays quiet unless it is confident, so don't expect a chatty bot.

Every review passes a set of checks before anything is posted. A message goes out only when all of these hold:

| Guard | Default | Meaning |
|---|---|---|
| Confidence | `0.7` | The agent's own confidence that a post is worth it must clear this threshold. |
| Posts per day | `10` | A per-channel cap on proactive posts in a day. |
| Minimum gap | `600 s` | Minimum time between two proactive posts in the same channel. |
| Review cadence | `1800 s` | How often the agent reviews the channel for something worth posting. |
| Quiet-thread window | `120 min` | How long a thread is left alone before it counts as "quiet". |

Confidence alone is never enough. A confident decision is still dropped if it would break the rate limits or if the proposed message is empty. Ambient posts go out through their own checked path, separate from the agent's normal replies.

## Digests

The `digest_enabled` setting (with an optional `digest_schedule`) exists in the Surogate Mate settings and is stored per channel. Studio doesn't show it as a toggle yet, and the runtime doesn't act on it. Treat it as reserved: turning it on records your preference, but no periodic digests are sent today.

## Enabling

1. Connect [Slack](/work/channels/slack) for the agent and open its channel settings.
2. In SUROGATE MATE, turn on FOLLOW THE CHANNEL so the agent builds context from the channel.
3. Turn on AMBIENT MODE to let it post on its own. The check values above apply per channel. The section's toggles set the agent-wide default, and a specific channel can override it.
