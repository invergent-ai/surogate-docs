---
title: Use cases
---

Here are seven end-to-end recipes for builders. Each one walks you through several steps and brings together a few Develop-mode features.

For simpler recipes aimed at operators, see [Work mode → Use cases](/work/use-cases).

---

## 1. Fine-tune an expert from your traffic

**Goal**: you have a regular skill that mostly works, but the base LLM gets it wrong N% of the time. You want to replace it with a fine-tuned expert.

**Prerequisites**:
- ≥100 successful sessions matching the skill's trigger in the last 90 days
- A way to host the fine-tuned model (vLLM endpoint, OpenAI fine-tune, Anthropic, OpenRouter: anything OpenAI-compatible)

### Steps

**1. Verify you have signal**.

In Sessions, filter by:
- Quality flag: 👍
- Time range: last 90 days
- Skill: `<your-skill>` (the SKILLS tab on each session must show your skill triggered)

You need a set of clean trajectories. Aim for ≥100 sessions, enough for a training run worth doing.

**2. Convert your skill to an expert (draft state)**.

Go to **Library → Skills & Tools** (see [Skills](/develop/features/skills-and-experts/)) → your skill → EDIT, and add this to the frontmatter:

```yaml
type: expert
model: qwen2.5-coder-7b
endpoint: ""                # leave blank until trained
trigger: SQL queries, ...
tools: [terminal, read_file]
max_iterations: 10
expert_status: draft
```

Then PUBLISH a new version (e.g. `v0.1.0`).

**3. Collect training data**.

```bash
curl -X POST http://ops.surogate.ai/v1/skills/<name>/collect \
  -H "Authorization: Bearer $TOKEN"
```

The platform exports successful trajectories to `tenant-{org_id}/shared/skills/{name}/training/dataset_YYYYMMDD_HHMMSS.jsonl`.

Check that it worked:

```bash
curl http://ops.surogate.ai/v1/skills/<name>/training-data \
  -H "Authorization: Bearer $TOKEN"
```

You should see the JSONL file with row counts. If the counts are low (under 100), keep improving the agent to get more 👍 sessions before you train.

**4. Train externally**.

Download the JSONL:

```bash
curl "http://ops.surogate.ai/v1/skills/<name>/file?path=training/dataset_XXXXX.jsonl" \
  -H "Authorization: Bearer $TOKEN" -O
```

Train with whichever pipeline you like:

```bash
# OpenAI fine-tuning
openai api fine_tunes.create -t dataset.jsonl -m gpt-4o-mini-2024-07-18

# Unsloth LoRA
python train.py --dataset dataset.jsonl --base unsloth/Qwen2.5-Coder-7B --output ./expert
```

Serve the resulting model behind an OpenAI-compatible endpoint:

```bash
vllm serve Qwen/Qwen2.5-Coder-7B \
  --enable-lora --lora-modules expert=./expert --port 8000
```

**5. Activate**.

```bash
curl -X POST http://ops.surogate.ai/v1/skills/<name>/activate \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"endpoint": "http://your-vllm-host:8000/v1"}'
```

The status moves from `draft` to `active`, and the base LLM now sees the expert under `# Available Experts`.

**6. Verify it works**.

Open a chat with an agent that has this skill attached and send a prompt that matches the trigger. Then check EVENTS:

```
expert.delegation       expert=<name>, task=<...>
tool.call               terminal(...)
expert.result           "..."
```

If the expert's output is good, the base LLM should keep calling it. If not, you may need to retrain on a bigger or better dataset.

**7. Monitor**.

After ~20 invocations, check:

```bash
curl http://ops.surogate.ai/v1/skills/<name> -H "Authorization: Bearer $TOKEN"
```

Look at `expert_stats.total_successes / total_uses`. Nothing retires an expert for you. When the success rate no longer justifies the expert, retire it with `POST /v1/skills/{id}/retire`, and the agent goes back to the base model for that task.

**8. Retrain**.

Every so often, run a fresh `collect` → train → activate cycle to keep the expert up to date with recent traffic.

---

## 2. Build a custom skill with conditional tool activation

**Goal**: a skill that only activates when certain tools are available. This suits workflows that depend on a particular tool.

### Steps

**1. Identify the dependency**.

Say you want a `kubectl-diagnose` skill that runs `kubectl describe ...` and analyses the output. It needs the `terminal` tool (or an MCP server that exposes `kubectl`).

**2. Write the skill**.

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

**3. Publish**.

POST the content to `/v1/skills`, then publish a tag.

**4. Attach to agents that have `terminal`**.

Agents with `terminal` in their allowlist load the skill. For agents where `terminal` is denied (customer-support agents, say), `requires_tools` filters the skill out, so it can't fire where its tool isn't available.

**5. Test**.

Open a chat with an agent that has `terminal` and ask: *"My nginx pod is failing, can you check?"*

In the SKILLS tab, `kubectl-diagnose` should load and be invoked. EVENTS should show `tool.call: terminal` with `kubectl describe ...`.

If the same prompt sent to an agent without `terminal` doesn't trigger the skill (or triggers it but errors), conditional activation is working.

---

## 3. Build an MCP server with OAuth

**Goal**: connect to an internal API that uses OAuth 2.1, so the agent can call your API safely without ever seeing the credentials.

### Steps

**1. Set up your MCP server**.

Use the [MCP SDK](https://modelcontextprotocol.io/sdk) to build a server that:
- Exposes tools matching your API (`create_ticket`, `list_users`, etc.)
- Accepts an OAuth bearer token in the `Authorization` header
- Optionally implements `MCP-Resource-Discovery` for the platform's `list_resources`

Deploy the MCP server somewhere the platform can reach it (your own K8s cluster, behind a domain like `mcp.acme.com`).

**2. Register the OAuth client in your IDP**.

So that Surogate's MCP proxy can authenticate, register a client in your OAuth provider:
- **Client ID** and **Client Secret**
- **Redirect URI**: the platform sets up a localhost redirect for PKCE automatically. You may need to allowlist `http://localhost:*/callback`
- **Scopes**: the smallest set your tools need

**3. Add the MCP server in Surogate**.

Go to **Library → Skills & Tools** (see [Skills](/develop/features/skills-and-experts/)) → MCP SERVERS tab → ADD SERVER:

```yaml
name: acme-internal-api
transport: http
url: https://mcp.acme.com
auth: oauth
oauth:
  client_id: <your-client-id>
  client_secret: <your-client-secret>
  scope: read write
```

**4. Store the client secret in the Vault**.

Go to VAULT → ADD CREDENTIAL:

```
Name: acme_internal_secret
Value: <your-client-secret>
```

In the MCP server config, change `client_secret: <your-client-secret>` to:

```yaml
client_secret_ref: acme_internal_secret
```

**5. Enable the server**.

Click ENABLE. The platform connects, runs the security scan on the tool definitions, and registers the tools that pass. The first time, the OAuth flow opens a browser so you can authorize:

- A localhost server starts
- Browser opens to `https://your-idp.com/authorize?...&code_challenge=...`
- You approve in the browser
- The token comes back to localhost
- The platform caches the token in `/var/lib/surogates/tokens/`

After that, tokens refresh automatically.

**6. Attach to an agent**.

Go to KNOWLEDGE & TOOLS → MCP Servers → + Attach server → `acme-internal-api`.

The agent can now see your MCP server's tools. Try it:

```
User: Create a Jira ticket about the recent outage with priority P1.
Agent: I'll create the ticket. [calls create_ticket(...)]
Agent: Ticket ABC-123 created.
```

**7. Audit credential access**.

Query the tenant audit log:

```sql
SELECT * FROM audit_log
WHERE org_id = $1 AND type = 'credential.access'
  AND data->>'name' = 'acme_internal_secret'
ORDER BY created_at DESC;
```

This shows when the secret was resolved and by which MCP proxy instance.

---

## 4. A/B evaluation of two agent versions

**Goal**: compare a new version of your agent with the current production version on a custom benchmark.

### Steps

**1. Build a Custom Benchmark from your 👎 corpus**.

Datasets → NEW DATASET → From Conversations:
- Filter: agent=`acme-support-bot`, thumb_down=true, last 30 days
- Format: SFT or Conversation
- Name: `acme-support-failures-2026q1`

**2. Wrap as an evaluation benchmark**.

Evaluations → NEW EVALUATION → Custom Benchmark:
- Name: `acme-support-regression-suite`
- Dataset: `acme-support-failures-2026q1`, split `train`
- Columns: the prompt column and the expected-answer column
- Scoring: **LLM judge**, with criteria like *"Did the answer accurately address the user's question?"*

You don't set the judge model here. It's set once per run, in step 4.

**3. Deploy the candidate agent**.

You can either:
- Clone `acme-support-bot` as `acme-support-bot-v2` and apply your changes
- Use a feature branch in the Hub

**4. Run both agents in one evaluation**.

Evaluations → `acme-support-regression-suite` → RUN EVALUATION:
- Target: `acme-support-bot` (production)
- Compare model: `acme-support-bot-v2` (the candidate)
- Judge LLM: Claude Sonnet, with your OpenRouter key

One run scores both targets on the same benchmark, so you don't have to line up two reports by hand. The key is stored on the server and isn't shown again.

**5. Compare**.

Once the results are in, look at:
- **Aggregate score**: does v2 beat v1?
- **Per-subset breakdown**: the report gives each subset's pass rate for both targets and the difference between them, so regressions stand out.
- **Per-sample detail**: the model output, judge score and judge reasoning for each sample.

**6. Decide**.

If v2 is better overall and has no critical regressions, promote it.

If v2 gets worse on important cases, keep iterating. Look at what v1 did right that v2 lost, and add a skill or adjust SOUL.md to match.

---

## 5. Synthetic data pipeline (teacher / judge / worker)

**Goal**: you don't have enough labeled traffic for fine-tuning, so you generate labeled training data with LLMs.

### Steps

**1. Define the task and unlabeled inputs**.

Say you want to train a sentiment classifier. You have 10,000 customer support tickets (the raw text) and need labeled sentiment.

**2. Build the synthetic dataset**.

Datasets → NEW DATASET → Synthetic Generation:

- **Inputs source**: paste a CSV / JSONL of unlabeled examples, or reference an existing dataset
- **Teacher**: a strong LLM (Claude Opus 4.7) that generates a candidate label per input
- **Judge**: a second LLM (Claude Sonnet 4.6) that scores the teacher's output 1-10
- **Worker**: a smaller model that produces the final formatted output
- **Threshold**: discard samples where judge score < 7

Click GENERATE.

**3. Monitor the pipeline**.

The PIPELINE tab shows the DAG. As the pipeline runs:
- The teacher generates candidates
- The judge scores them
- The worker formats the candidates that survive
- The final dataset is written to the Hub

**4. Inspect quality**.

Open SAMPLES, click some random rows, and check that the labels make sense. If the teacher is unreliable, switch to a stronger model and run it again.

**5. Train**.

Start a NEW RUN with the synthetic dataset as input, using the SFT method and any base model you like.

**6. Combine with real traffic**.

If you also have a few hundred real labeled examples, combine them with the synthetic data in the same training run. Real data is worth the most, and synthetic data fills the gaps.

---

## 6. Integrate via the API channel for batch jobs

**Goal**: your nightly pipeline needs an agent to process 1,000 customer cases with no human involved.

### Steps

**1. Get a service-account token from an admin**.

```bash
# Admin issues a token
curl -X POST http://ops.surogate.ai/v1/admin/service-accounts \
  -H "Authorization: Bearer <admin-jwt>" \
  -d '{"org_id": "...", "name": "nightly-classifier-pipeline"}'

# Response: token is returned ONCE
# {"id": "...", "token": "surg_sk_..."}
```

The token starts with `surg_sk_`. Store it somewhere safe.

**2. Make sure the agent has the right setup**.

The agent, `classifier-bot`, needs to:
- Be `running`
- Have the right skills attached
- Have `create_artifact` among its allowed tools (so the response is structured)

**3. Write your pipeline**.

```python
import json
import requests
from time import sleep

SA_TOKEN = "surg_sk_..."  # from secret store
BASE = "http://ops.surogate.ai/v1/api"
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

**4. Idempotency**.

`idempotency_key` is a **body field**, not a header. An `Idempotency-Key` header is ignored, and you'd get a duplicate session.

Keys are scoped per org and never expire. The first call returns `deduplicated: false` with a new session. A repeat returns `deduplicated: true` with the original `session_id` and queues no new work. Keys from different orgs never collide.

Use `metadata` to pass your own data through. It lands on `sessions.config['pipeline_metadata']`, which you can use to join results back to your records.

**5. Submit in batches**.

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

**6. Concurrency**.

The platform handles parallel API requests, so you can run several at once:

```python
from concurrent.futures import ThreadPoolExecutor, as_completed

with ThreadPoolExecutor(max_workers=10) as ex:
    futures = {ex.submit(classify_case, c): c for c in cases}
    for f in as_completed(futures):
        # ...
```

Mind the rate limit. The default is 300 requests/min, counted per org **and** agent in a fixed 60s window, and you can change it per tenant with the governance setting `rate_limit_rpm`. Go over it and the platform returns `429`.

**7. Monitor**.

API-channel sessions appear in the Sessions list with `channel=api`, and you can filter and audit them like any other session.

To monitor from the pipeline side, use the SQL view:

```sql
SELECT status, count(*) FROM sessions
WHERE org_id = $1
  AND channel = 'api'
  AND created_at > now() - interval '24 hours'
GROUP BY status;
```

**8. Record judge grades back onto the session**.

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

---

## 7. Saga rollback flow (multi-step external mutation)

**Goal**: an agent that creates resources in several external systems. If any step fails, the earlier steps roll back automatically.

### Steps

**1. Identify the operation**.

For example: "create a customer in Salesforce, then a project in Jira, then send a welcome email." If the email step fails, you don't want a half-set-up customer.

**2. Configure MCP servers with declared undo tools**.

Each MCP server that changes external state must expose an undo tool:

- `create_salesforce_customer` ↔ `delete_salesforce_customer`
- `create_jira_project` ↔ `delete_jira_project`
- `send_email` (no undo, since you can't unsend; mark it as escalation-only)

The MCP server's tool definition says which undo tool goes with which forward tool.

**3. Enable Saga on the agent**. (The Saga card only appears where the deployment sets `saga_ui_enabled`. It's off on the hosted platform and can be turned on for on-prem installs.)

Go to CONFIG → Saga and toggle it ON. Settings:
- `default_step_timeout: 300`
- `default_max_retries: 2`

**4. Have the agent execute the flow**.

The agent calls each MCP tool in order, and the platform tracks each call as a saga step.

**5. Failure case**.

If `send_email` fails:
1. The saga detects the failed step
2. The platform calls `delete_jira_project` to undo the previous step
3. The platform calls `delete_salesforce_customer` to undo the first step
4. Everything is back to how it was before the flow
5. The session emits **one** `saga.compensate` event per saga (not one per undo), carrying `steps_rolled_back` and the rollback `reason`
6. The session METADATA's `saga.compensated` flag is set

**6. Escalation case**.

If `send_email` fails AND `delete_jira_project` ALSO fails (e.g. the Jira API is down):
1. The saga transitions to `escalated`
2. The `saga.compensate` event carries a non-empty `failed_steps` list naming the undo calls that themselves failed
3. An operator sorts it out by hand. Escalation emits no event of its own and raises no inbox item (`inbox.governance_gate` belongs to the approval gate, not to saga)

**7. Observability**.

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

**8. Read-only tools are excluded**.

Saga doesn't track `read_file`, `search_files`, `web_search` or `skills_list`, because they don't change state. Calls are only forced to run one at a time when tools that change state are involved.

---

## Where to go from here

You've now seen the main builder workflows. To go deeper:

- [Runtime architecture](/develop/reference/runtime-architecture/): the surogates runtime under the hood
- [Tool catalog](/develop/reference/tool-catalog/): every built-in tool with parameters
- [Event types](/develop/reference/event-types/): the full event log enum
- [Glossary](/develop/reference/glossary/): every term in one place

Or go back to [the builder loop overview](/develop/loop/overview/) for the iteration cycle.
