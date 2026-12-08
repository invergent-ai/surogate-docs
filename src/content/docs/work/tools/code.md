---
title: Coding agents (`/code`)
---

`/code` runs a real vendor coding agent, **Claude Code** or **Codex**, inside the session's sandbox. It works on the session workspace and runs on **your own** subscription or API plan.

The platform never runs an OAuth flow for you and never calls the coding-agent providers itself. You connect a credential that the vendor's CLI created on your machine, and the agent runs the genuine vendor binary in your own per-session sandbox.

## Sub-commands

```
/code                          show help
/code status                   show which providers are connected
/code login <claude|codex>     how to connect your plan
/code logout <claude|codex>    disconnect (deletes the stored credential)
/code claude "<task>"          run Claude Code on the workspace
/code codex "<task>"           run Codex on the workspace
```

`login` and `logout` accept either the agent name (`claude` / `codex`) or the provider name (`anthropic` / `openai`).

## Flags

On a run command, flags go after the task:

| Flag | Values | Meaning |
|---|---|---|
| `--model <m>` | provider model id | Picks the model the coding agent uses |
| `--effort <level>` | `low` / `medium` / `high` / `xhigh` | Reasoning effort level |
| `--allow read-only` | None | Runs without write access. Without it, the agent runs in its normal (bypass) mode |
| `--repo <name>` | a configured repo name | Targets a specific configured repository (see [Repository runs](#repository-runs)) |

Example:

```
/code claude "add retry logic to the HTTP client" --model claude-sonnet-4-6 --effort high
```

## Connecting your plan

![Settings → Profile → Coding Agents, where you connect your own Claude Code or Codex plan](../../../../assets/screenshots/work-settings-coding-agents.png)

Connections are stored **per user**, encrypted in the credential vault, with one entry per provider. There is no shared fallback, on purpose: if you haven't connected a plan yourself, `/code` shows "not connected" and never borrows someone else's.

Run `/code login <claude|codex>` for instructions, then paste the credential in **Settings → Profile**, in the **Coding Agents** section:

| Provider | On your machine, run | Paste |
|---|---|---|
| Claude (subscription) | `claude setup-token` (needs a Claude Pro/Max plan) | the `sk-ant-oat…` token |
| Claude (API) | Nothing | an `sk-ant-api…` key |
| Codex (subscription) | `codex login` (needs a ChatGPT plan) | the contents of `~/.codex/auth.json` |
| Codex (API) | Nothing | an `sk-…` OpenAI key |

The secret you paste only travels over the dedicated credential route, never through a chat message or the event log. `/code status` lists which providers are connected and in which mode. `/code logout <provider>` deletes the stored credential.

Operators can also connect **agent-owned** Claude Code / Codex plans (under the agent's own service account) from the CONFIG → **Coding** tab; see [Configure an agent](/work/workflow/configure-agent/). The **Coding** tab only appears when the `/code` capability is enabled in **Capabilities**.

## How a run works

A run sends a start event, streams its progress, and ends with a result you see in the chat. Behind the scenes, the credential is injected **only** into the environment of the CLI process inside your own sandbox. Conflicting provider environment variables are cleared first, and the credential is removed after the run. Credentials never appear in any event payload or log. `/code` command text also skips the prompt-injection screen, because it is a command to your own coding agent and never reaches the platform's chat model.

Each run is limited by the sandbox pod's deadline (roughly one hour). You can connect a plan on any deployment, but **running** one needs the sandbox image that includes the `claude` / `codex` CLIs.

### Workspace runs

By default `/code` works only on the session's `/workspace`. The coding agent reads and edits files there and reports back in the chat. Add `--allow read-only` to stop it from writing.

### Repository runs

If the agent has configured repositories (set on the CONFIG → **Coding** tab) and you pass `--repo <name>`, the run checks out that repository instead, makes its changes on a fresh branch, and **opens a pull request**.

Repository runs have a few extra requirements:

- A repo run has to write, so `--allow read-only` is rejected. Run it again without the flag.
- A GitHub token must be connected for the agent (on the **Coding** tab). Without one, the run asks you to connect it first.
- If `--repo` names a repository that isn't configured, the run tells you so instead of guessing.

## Related pages

- [Slash commands](/work/tools/commands/): the full command reference.
- [Configure an agent](/work/workflow/configure-agent/): the **Capabilities** toggle and the **Coding** tab (repositories, agent-owned plans, GitHub token).
