---
title: Use cases
description: "Builder recipes that take a running agent further: train an expert, add your own MCP tools, A/B test, generate data, drive it from code and roll back multi-step changes."
---

Seven recipes for builders. Each takes an agent that already runs in Work mode and goes further: training an expert from its sessions, wiring in your own tools, measuring a change before you ship it, or driving the agent from code.

<!-- facts -->
- **4** training methods in Studio: SFT, DPO, GRPO and distillation
- **4** places a model can come from: your Hub, Hugging Face, OpenRouter or any OpenAI-compatible URL
- **2** chat-dataset formats: conversations with tools, and text-only SFT pairs
- **7** recipes on this page, each one start to finish

> New to agents? Start with [Work use cases](/work/use-cases/), which builds the Northwind Bikes support agent these recipes assume.

![Start a training run: supervised fine-tune, preference (DPO), reinforcement (GRPO) or knowledge distillation](../../../assets/screenshots/dev-training-methods.png)

## Fine-tune an expert from your traffic

**Goal**: you have a regular skill that mostly works, but the base LLM gets it wrong N% of the time. You want to replace it with a fine-tuned expert.

**Prerequisites**:
- ≥100 good sessions where the skill fired, from recent traffic
- Compute for the training run and for serving the model, or a model you host yourself behind an OpenAI-compatible URL

<!-- steps -->

### Verify you have signal

Open **Sessions**. The list groups chats by quality, and chats with a thumbs-down carry a red ▼ chip. Open a few chats from the **👍 Positive** group and check that their **Skills** tab shows your skill.

Aim for ≥100 such sessions, enough for a training run worth doing.

### Build a dataset from the good chats

In **Sessions**, select the chats and click **Make a dataset →**. The **New dataset** form opens with them already chosen:

- **Dataset name**: lowercase and hyphens, for example `sql-expert-v1`
- **Agents**: the agents whose chats go in
- **Time range**: **Last 24 hours**, **Last 7 days**, **Last 30 days** or **All time**
- **Quality**: **👍 Positive**
- **More filters**: set **Skill / expert** to your skill
- **Format**: **Conversations with tools** keeps tool calls and results. **Text-only SFT pairs** keeps one prompt and reply per answered question.

Click **Build dataset**.

![The New dataset form: dataset name, agents, time range, a Quality filter set to Negative, Positive, Flagged or All, channel and skill filters, and the two formats](../../../assets/screenshots/dev-dataset-from-chats.png)

You can also start from **Datasets** → **+ New dataset** → **From chats**. That form has an **Only good chats** switch in place of the **Quality** filter.

### Train the model

Go to **Training** → **+ New run** and pick **Supervised Fine-Tune**. Set the **Base model**, then under **Dataset** pick **Local** and choose the dataset you built. Training runs on the compute you set up under **Compute**.

When the run finishes, open it and use **Merge adapter into base** (or **Promote the merged model**, if the trainer already merged it). Either one writes the model to a new repository in your hub.

You can also train somewhere else. Then skip this step and add the model by its URL in the next one.

### Deploy the model

Go to **Models** → **Deploy model** and pick where the model comes from:

- **Local Hub**: a model in your hub. Trained runs land here.
- **Hugging Face**: a public model, by repo and revision
- **OpenRouter**: a model served by OpenRouter
- **URL**: any OpenAI-compatible endpoint you host yourself

![Deploy model: choose Local Hub, Hugging Face, OpenRouter or URL as the source](../../../assets/screenshots/dev-models-deploy-sources.png)

The model must be running before you can activate the expert.

### Turn the skill into an expert

Go to **Library → Skills & Tools** (see [Skills](/develop/features/skills-and-experts/)), open your skill and edit it. Switch on **Is Expert**, then set:

- **Deployed Model**: the model from the previous step. The endpoint comes from the model, so you don't type it.
- **Max Iterations**: how many tool-call rounds the expert gets (default 10)
- **Allowed Tools**: the tools the expert may call

Save. The skill is now an expert in the `draft` state, and Studio writes `type: expert`, `model`, `endpoint`, `max_iterations` and `expert_status` into its SKILL.md for you.

### Activate

In the skill's panel, click **Activate**. Activation fails if the model has no live serving endpoint. The status moves from `draft` to `active`, every agent bundle that embeds the skill is republished, and the base LLM now sees the expert under `# Available Experts`.

### Verify it works

Open a chat with an agent that has this skill attached and send a prompt that matches the trigger. Then check the session's **Events** tab:

```
expert.delegation       expert=<name>, task=<...>
expert.result           "..."
```

If the expert's output is good, the base LLM should keep calling it. If not, you may need to retrain on a bigger or better dataset.

### Monitor

After ~20 invocations, review how the expert did. A 👍 or 👎 on an expert's answer records `expert.endorse` or `expert.override`. On a self-hosted runtime, the `v_expert_outcomes` view joins each delegation with its result and that feedback.

Nothing retires an expert for you. When the results no longer justify it, click **Retire** in the skill's panel, and the agent goes back to the base model for that task.

### Retrain

Every so often, build a fresh dataset from recent 👍 chats, train, deploy and activate again to keep the expert up to date.

<!-- /steps -->

## Build a custom skill with conditional tool activation

**Goal**: a skill that only activates when certain tools are available. This suits workflows that depend on a particular tool.

<!-- steps -->

### Identify the dependency

Say you want a `kubectl-diagnose` skill that runs `kubectl describe ...` and analyses the output. It needs the `terminal` tool (or an MCP server that exposes `kubectl`).

### Write the skill

```markdown
---
name: kubectl-diagnose
description: Diagnose K8s pod issues by running kubectl describe and analysing output
trigger: pod is failing, k8s issue, debug pod, kubectl, why isn't this running
requires_tools: [terminal]
---

When asked to diagnose a Kubernetes pod issue:

1. Use `terminal` to run `kubectl describe pod <name>` (ask the user for the pod name if not given).
2. Identify the failure mode:
   - **ImagePullBackOff** → image registry / authentication issue
   - **CrashLoopBackOff** → check `kubectl logs --previous`
   - **Pending** → check node taints / resource requests
   - **OOMKilled** → memory limit too low or memory leak
3. For each finding, suggest a concrete fix (kubectl command or YAML diff).

Format your response as:
**Finding**: brief description
**Cause**: technical explanation
**Fix**: specific action to take
```

### Publish

Save the file as `SKILL.md`. Go to **Library → Skills & Tools** → **Add a skill** → **Import**, pick the file and click **Import**. The import reads `requires_tools` from the frontmatter.

Then open the skill, click **Publish** and give it a tag such as `v1.0.0`.

### Attach to agents that have `terminal`

Agents with `terminal` in their allowlist load the skill. For agents where `terminal` is denied (customer-support agents, say), `requires_tools` filters the skill out, so it can't fire where its tool isn't available.

### Test

Open a chat with an agent that has `terminal` and ask: *"My nginx pod is failing, can you check?"*

In the session's **Skills** tab, `kubectl-diagnose` should load and be invoked. The **Events** tab should show `tool.call: terminal` with `kubectl describe ...`.

If the same prompt sent to an agent without `terminal` doesn't trigger the skill (or triggers it but errors), conditional activation is working.

<!-- /steps -->

## Build an MCP server with OAuth

**Goal**: connect to an internal API that uses OAuth 2.1, so the agent can call your API without ever seeing the credentials.

<!-- steps -->

### Set up your MCP server

Use the [MCP SDK](https://modelcontextprotocol.io/sdk) to build a server that:
- Exposes tools matching your API (`create_ticket`, `list_users`, etc.)
- Speaks MCP over HTTP
- Accepts an OAuth bearer token in the `Authorization` header

Deploy the MCP server somewhere the platform can reach it (your own K8s cluster, behind a domain like `mcp.acme.com`).

### Prepare your authorization server

The runtime signs in with the MCP SDK's OAuth client. It discovers your authorization server, registers itself as a client, and runs the authorization-code flow with PKCE. The Studio form has no client ID or secret fields, so your authorization server must allow **dynamic client registration**.

The redirect goes to `http://localhost:<port>/callback`, on a free port picked at sign-in. Allow that redirect, and grant the smallest set of scopes your tools need.

### Add the MCP server in Surogate

Go to **Library → Skills & Tools** (see [Skills](/develop/features/skills-and-experts/)) → **MCP Servers** → **Add server**, and fill in the form:

- **Name**: `acme-internal-api`
- **Description**: what the server provides
- **Transport**: **HTTP**
- **URL**: `https://mcp.acme.com/mcp`
- **Auth Method**: **OAuth**
- **Timeout (seconds)**: leave the default, `120`

Click **Add Server**.

With OAuth, no client secret goes in the Vault. The Vault holds keys for **API Key** auth.

### Enable the server and sign in

Click **Enable**. The platform connects, scans the tool definitions, and registers the tools that pass.

The first connection runs the OAuth sign-in:

- The runtime starts a callback server on a localhost port
- A browser opens on your authorization server's authorize URL. Where there is no display, the runtime prints the URL to open by hand.
- You approve in the browser
- The authorization code comes back to the localhost callback. The runtime waits up to 300 seconds for it.
- The runtime stores the tokens in `~/.surogates/mcp-tokens/` (or `$SUROGATES_HOME/mcp-tokens/`)

After that, tokens refresh automatically.

### Attach to an agent

Go to **Agents** → your agent → **Knowledge & Tools** → **MCP Servers** → **+ Attach server...** → `acme-internal-api`.

The agent can now see your MCP server's tools. Try it:

```
User: Create a Jira ticket about the recent outage with priority P1.
Agent: I'll create the ticket. [calls create_ticket(...)]
Agent: Ticket ABC-123 created.
```

### Audit credential access

OAuth tokens never pass through the Vault, so they leave no audit rows. If a server uses **API Key** auth, each time the MCP proxy reads the key from the Vault it writes a `credential.access` row. On a self-hosted runtime, query the tenant audit log:

```sql
SELECT * FROM audit_log
WHERE org_id = $1 AND type = 'credential.access'
  AND data->>'credential' = 'acme-internal-api'
ORDER BY created_at DESC;
```

Each row's `data` holds `consumer` (for example `mcp_server:acme-internal-api`), `scope` (`user`, `service_account`, `org` or `missing`) and `found`.

<!-- /steps -->

## A/B evaluation of two agent versions

**Goal**: compare a new version of your agent with the current production version on a custom benchmark.

<!-- steps -->

### Build a dataset from your 👎 corpus

In **Sessions**, chats with a thumbs-down carry a red ▼ chip and sit in the **👎 Negative** group. Select the ones from `acme-support-bot` and click **Make a dataset →**. In the **New dataset** form:
- **Agents**: `acme-support-bot`
- **Time range**: **Last 30 days**
- **Quality**: **👎 Negative**
- **Format**: **Text-only SFT pairs**, which gives one prompt and one reply per row
- **Dataset name**: `acme-support-failures-2026q1`

Click **Build dataset**.

The replies in this dataset are the ones users rejected. Before you use them as the expected answers, replace them with correct ones.

### Wrap as an evaluation benchmark

Go to **Evaluations** → **Browse benchmarks** → **+ Custom benchmark**:
- **Name**: `acme-support-regression-suite`
- **Dataset**: `acme-support-failures-2026q1`
- **Columns**: the **Prompt column** and the **Answer column**
- **Scoring**: **LLM judge**
- **Judge criteria**: for example *"Did the answer accurately address the user's question?"*

Click **Create benchmark**. You don't set the judge model here. It's set once per run, in the run step.

### Deploy the candidate agent

Create a second agent, `acme-support-bot-v2`, with the same setup as `acme-support-bot` plus your changes.

### Run the evaluation on each agent

Open **Evaluations** → **+ New evaluation**, add `acme-support-regression-suite`, and set the target:
- **Target**: **Agent** → `acme-support-bot` (production)
- **LLM Judge**: **External**, with the judge's model id, base URL and API key, for example Claude Sonnet through OpenRouter
- **Subset (optional)**: a sample count for a quick run, or leave it at the full set

Click **Start evaluation →**. Then run the same evaluation again with `acme-support-bot-v2` as the target.

**Compare model (optional)** takes a deployed model, not an agent. It fits when you compare two models. For two agents, run the benchmark once per agent.

### Compare

Once both runs are in, open each one and look at:
- **Overall score**: does v2 beat v1?
- **Per-sample detail**: the **Samples** tab shows the model output, judge score and judge reasoning for each sample. Look for prompts v1 passed and v2 failed.

### Decide

If v2 is better overall and has no critical regressions, promote it.

If v2 gets worse on important cases, keep iterating. Look at what v1 did right that v2 lost, and add a skill or adjust SOUL.md to match.

<!-- /steps -->

## Synthetic data pipeline (teacher / judge / worker)

**Goal**: you don't have enough labeled traffic for fine-tuning, so you generate labeled training data with LLMs.

<!-- steps -->

### Define the task

Say you want a support model that answers billing, refund and shipping questions. You don't have enough real chats, so you have a strong model write examples for you.

### Build the synthetic dataset

Go to **Datasets** → **+ New dataset** → **Generate synthetic**:

- **Name**: for example `support-synthetic-v1`
- **What should the data teach?**: the brief the teacher writes from, for example *"Generate realistic customer questions about billing, refunds and shipping, paired with correct answers grounded in the product docs."*
- **Teacher model**: a strong deployed model that writes the samples
- **Judge model**: a second deployed model that scores each sample
- **Topics to cover (optional)**: comma-separated topics such as `billing, refunds, shipping`. Each row is generated for a sampled topic, so outputs vary.
- **Samples to generate**: default `5000`
- **Quality threshold**: a value from 0 to 1, default `0.8`. The judge scores on a 1 to 10 scale, the threshold maps onto it, and samples below it are dropped.
- **Format**: **SFT pairs** (columns `instruction` and `response`, for SFT) or **Preference pairs** (columns `prompt`, `chosen` and `rejected`, for DPO)

Click **Quick build**, or **Save draft** to edit the pipeline first.

The form's subtitle also names a worker, but the starter pipeline it builds has two models: the teacher and the judge.

### Monitor the pipeline

Open the dataset's **Pipeline** tab. It shows the steps the build runs:
- The teacher writes each sample
- The judge scores it
- The quality filter drops samples under the threshold
- The final dataset is written to the Hub

### Inspect quality

Open the **Samples** tab, click some random rows, and check that the answers make sense. If the teacher is unreliable, switch to a stronger model and run it again.

### Train

Go to **Training** → **+ New run**. Pick **Supervised Fine-Tune** for SFT pairs or **Preference (DPO)** for preference pairs, choose the synthetic dataset under **Dataset** → **Local**, and pick any base model you like.

### Combine with real traffic

If you also have a few hundred real labeled examples, train on them together with the synthetic data. A run takes one dataset, so put both sets in one file and add it with **Datasets** → **+ New dataset** → **Upload files**. Real data is worth the most, and synthetic data fills the gaps.

<!-- /steps -->

## Integrate via the API channel for batch jobs

**Goal**: your nightly pipeline needs an agent to process 1,000 customer cases with no human involved.

<!-- steps -->

### Create an API key for the agent

Open the agent's **Channels** tab → **Web** → **API access**. Name the key under **Keys** (for example `nightly-classifier-pipeline`) and click **Create key**.

The key starts with `surg_sk_`. It is shown once, under **Copy your key now**. Only a hash is stored, so if you lose it, revoke the key and make a new one. The key belongs to this agent, so requests made with it need no agent selector.

The same card lists the **Base URL**: the agent's endpoint plus `/v1/api`. It appears once the agent is deployed and running.

### Make sure the agent has the right setup

The agent, `classifier-bot`, needs to:
- Be running
- Have the right skills attached

### Write your pipeline

```python
import json
import requests
from time import sleep

SA_TOKEN = "surg_sk_..."  # from secret store
BASE = "https://<agent-endpoint>/v1/api"  # the Base URL from API access
H = {"Authorization": f"Bearer {SA_TOKEN}"}

def classify_case(case):
    # Submit. The token fixes the agent — the body carries no agent selector.
    resp = requests.post(
        f"{BASE}/prompts",
        headers=H,
        json={
            "prompt": f"Classify this support case: {case['text']}",
            "idempotency_key": case["case_id"],
            "metadata": {"pipeline": "nightly-batch", "version": "v3"},
        },
    )
    session_id = resp.json()["session_id"]

    # Poll for a terminal status
    while True:
        s = requests.get(f"{BASE}/sessions/{session_id}", headers=H).json()
        if s["status"] in ("completed", "failed"):
            break
        sleep(5)

    # Read the log. Events are SSE; the answer is the LAST llm.response.
    answer, etype = None, None
    with requests.get(
        f"{BASE}/sessions/{session_id}/events", headers=H, stream=True
    ) as r:
        for line in r.iter_lines(decode_unicode=True):
            if line.startswith("event:"):
                etype = line.split(":", 1)[1].strip()
                if etype in ("session.done", "stream.timeout"):
                    break
            elif line.startswith("data:") and etype == "llm.response":
                answer = json.loads(line.split(":", 1)[1])["message"].get("content") or answer
    return answer

# Process the batch
with open("cases.jsonl") as f:
    for line in f:
        case = json.loads(line)
        case["classification"] = classify_case(case)
        print(json.dumps(case))
```

The rules for reading events (SSE only under `/v1/api/`, no `assistant.final` type, stream caps) are spelled out in [Sessions → API channel sessions are different](/develop/features/sessions/#api-channel-sessions-are-different).

### Idempotency

`idempotency_key` is a **body field**, not a header. An `Idempotency-Key` header is ignored, and you'd get a duplicate session.

Keys are scoped per org and never expire. The first call returns `deduplicated: false` with a new session. A repeat returns `deduplicated: true` with the original `session_id` and queues no new work. Keys from different orgs never collide.

Use `metadata` to pass your own data through. It lands on `sessions.config['pipeline_metadata']`, which you can use to join results back to your records.

### Submit in batches

One request can carry up to **100** prompts:

```python
rows = [json.loads(line) for line in open("cases.jsonl")][:100]

resp = requests.post(
    f"{BASE}/prompts:batch",
    headers=H,
    json={"prompts": [
        {
            "prompt": f"Classify this support case: {row['text']}",
            "idempotency_key": row["case_id"],
            "metadata": {"pipeline": "nightly-batch"},
        }
        for row in rows
    ]},
)
for row, result in zip(rows, resp.json()["results"]):
    row["session_id"] = result["session_id"]   # None when result["error"] is set
```

Each entry is accepted or rejected on its own, so one bad prompt doesn't fail the rest. A rejected entry comes back with `error` set and `session_id: null`. The response keeps the input order, so you can zip it straight onto your source rows. The call only returns a 500 when *every* entry failed.

### Concurrency

The platform handles parallel API requests, so you can run several at once:

```python
from concurrent.futures import ThreadPoolExecutor, as_completed

with ThreadPoolExecutor(max_workers=10) as ex:
    futures = {ex.submit(classify_case, c): c for c in cases}
    for f in as_completed(futures):
        # ...
```

Mind the rate limit. The default is 300 requests/min, counted per org **and** agent in a fixed 60s window, and you can change it per tenant with the governance setting `rate_limit_rpm`. Go over it and the platform returns `429`.

### Monitor

API-channel sessions appear in the Sessions list with `channel=api`, and you can filter and audit them like any other session.

To monitor from the pipeline side, use the SQL view:

```sql
SELECT status, count(*) FROM sessions
WHERE org_id = $1
  AND channel = 'api'
  AND created_at > now() - interval '24 hours'
GROUP BY status;
```

### Record judge grades back onto the session

If the pipeline scores its own outputs, write the grade back so training-data selection can take it into account:

```python
requests.post(
    f"{BASE}/sessions/{session_id}/events/{event_id}/feedback",
    headers=H,
    json={
        "rating": "up",                              # required — "up" or "down"
        "score": 0.82,                               # optional float, 0.0–1.0
        "criteria": {"accuracy": 1.0, "tone": 0.5},  # float values only
        "rationale": "Correct label, slightly verbose.",
    },
)
```

`event_id` is the numeric event id: the `id:` line of the SSE stream, or `events.id` in SQL. It must point to an `llm.response` or an `expert.result` event, and anything else gets a 400. Feedback on an `llm.response` emits `user.feedback`. On an `expert.result` it emits `expert.endorse` or `expert.override`, depending on the rating.

Feedback posted with a service-account token is stored with `source: "judge"`, while a user JWT posting to the `/v1/…` route gets `source: "user"`. That keeps judge grades apart from human 👍/👎 when you build a training set. Repeat calls from the same principal do nothing and return the existing rating unchanged.

<!-- /steps -->

## Saga rollback for multi-step tool calls

**Goal**: an agent that makes several changes in a row. If any step fails, the earlier steps roll back automatically.

<!-- steps -->

### Identify the operation

For example: "generate the config files, run the migration script, then rebuild the index," all inside the agent's sandbox. If the last step fails, you don't want a half-changed workspace.

### Know what saga can undo

Before each tool call that changes state, the runtime takes a checkpoint of the agent's sandbox. To undo a step, saga restores that checkpoint.

The saga engine also has a slot for an MCP undo tool per step, such as `delete_jira_project` for `create_jira_project`. The runtime doesn't fill that slot for tool calls today, so a rollback restores the sandbox only. It doesn't call your MCP servers, and records created in Salesforce, Jira or an email system stay where they are. Clean those up by hand or with your own flow.

### Enable Saga on the agent

(The Saga card only appears where the deployment sets `saga_ui_enabled`. It's off on the hosted platform and can be turned on for on-prem installs.)

Go to the agent's **Config** tab → **Saga** and switch on **Multi-step Tool Chain Tracking**. The fields and their defaults:
- **Step Timeout (s)**: `300`
- **Max Retries**: `2`
- **Retry Delay (s)**: `1.0`

### Have the agent execute the flow

The agent calls each tool in order, and the platform tracks each call as a saga step.

### Failure case

If the third step fails:
1. The saga detects the failed step
2. The platform undoes the second step by restoring its checkpoint
3. The platform undoes the first step the same way
4. The sandbox is back to how it was before the flow
5. The session emits **one** `saga.compensate` event per saga (not one per undo), carrying `steps_rolled_back` and the rollback `reason`
6. A `saga.complete` event follows, with the saga's final `status`

### Escalation case

If the third step fails AND an undo ALSO fails (for example, the sandbox can't be provisioned for the rollback):
1. The saga transitions to `escalated`
2. The `saga.compensate` event carries a non-empty `failed_steps` list naming the steps that could not be undone
3. The `saga.complete` event carries `status: escalated`
4. An operator sorts it out by hand. Escalation raises no inbox item (`inbox.governance_gate` belongs to the approval gate, not to saga)

### Observability

To see saga state, query:

```sql
SELECT
  s.id, s.status, s.created_at,
  count(*) FILTER (WHERE e.type = 'saga.step_begin') AS steps_started,
  count(*) FILTER (WHERE e.type = 'saga.step_committed') AS steps_committed,
  count(*) FILTER (WHERE e.type = 'saga.compensate') AS compensations,
  bool_or(e.type = 'saga.compensate'
          AND jsonb_array_length(coalesce(e.data->'failed_steps', '[]'::jsonb)) > 0)
    AS escalated
FROM sessions s
LEFT JOIN events e ON e.session_id = s.id
WHERE s.org_id = $1
  AND e.type LIKE 'saga.%'
GROUP BY s.id
ORDER BY s.created_at DESC
LIMIT 100;
```

### Read-only tools are excluded

Saga doesn't track `read_file`, `search_files`, `web_search` or `skills_list`, because they don't change state. Calls are only forced to run one at a time when tools that change state are involved.

<!-- /steps -->

## Where to go next

<!-- cards -->
- [Runtime architecture](/develop/reference/runtime-architecture/): the runtime under the hood.
- [Tool catalog](/develop/reference/tool-catalog/): the built-in tools and their parameters.
- [Event types](/develop/reference/event-types/): every event a session can record.
- [The builder loop](/develop/loop/overview/): build, observe, train and redeploy, as one cycle.
