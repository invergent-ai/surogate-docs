---
title: Evaluations
sidebar:
  label: Evaluations
---

Evaluations tell you how well a model or agent does on a benchmark. You can pick from the 40 built-in benchmarks, or build a Custom Benchmark from your own data.

## The benchmarks catalog

![The benchmark catalog, grouped into nine categories](../../../../assets/screenshots/dev-eval-benchmarks.png)

Click **BROWSE BENCHMARKS** on the Evaluations page to see all 40 benchmarks, grouped into 9 categories:

| Category | Examples |
|---|---|
| **Reasoning** | GSM8K, ARC-AGI, GPQA |
| **Language** | HellaSwag |
| **Knowledge** | MMLU, MMLU-Pro, MMLU-Redux, SuperGPQA |
| **Coding** | HumanEval, HumanEval+, MBPP, LiveCodeBench v6, Text-to-SQL (BIRD) |
| **Safety** | TruthfulQA, ToxiGen, Red Team, Guardrails |
| **Chat** | MT-Bench |
| **Instruction** | IFEval, IFBench |
| **Agent** | SWE-bench (Verified / Multilingual / Pro), Terminal-Bench 2.0, TAU-Bench, BFCL v4, MCP-Atlas, MCPMark, Tool Decathlon, DeepPlanning, WideSearch, VITA-Bench |
| **Vision** | MMMU, MMMU-Pro, MathVista, ChartQA, DocVQA, OCRBench, HallusionBench, RealWorldQA |

Each benchmark has its own detail page with:

- **What it measures**
- **How it works**: the test methodology
- **Strengths**: what it's good at telling apart
- **Limitations**: what it doesn't tell you
- **When to use**: pick this benchmark if you're optimising for X
- **Use cases**: agent types that benefit from this benchmark

Click **RUN EVALUATION** at the top of any benchmark's page to start a run on it.

Your custom benchmarks sit in the same catalog as the built-ins. A custom benchmark belongs to the project that created it, and other projects never see it. The built-ins are global and owned by nobody. Archived benchmarks are hidden, and **Show archived** at the bottom of the page brings them back into view, each with a **Restore** button.

## Custom Benchmark builder

![Opening a category lists its benchmarks with their sample counts, selectable as a batch](../../../../assets/screenshots/dev-eval-benchmark-list.png)

When the built-in benchmarks don't fit your use case, score one of your own datasets instead. Go to **NEW EVALUATION** → **Custom Benchmark**.

- **Name** and **Description**: what the benchmark tests.
- **Dataset**: pick one of the project's datasets (often a 👎 corpus or hand-written edge cases), then its **split**.
- **Columns**: which column holds the prompt and which holds the expected answer. The picker reads the real columns from the dataset.
- **Scoring**: how each answer is judged:

| Scoring | How it decides |
|---|---|
| **Contains** | The expected answer appears anywhere in the model's output. |
| **Exact match** | The whole output equals the expected answer, after formatting cleanup. Trailing punctuation still counts as different. |
| **Regex** | A pattern pulls the answer out of the output, then compares it exactly. |
| **LLM judge** | A model scores each answer against the expected one, using criteria you write. |

Save it (`POST /api/benchmarks`) and the benchmark joins your catalog, with the dataset's row count as its sample size. It runs from the config you saved, so every run uses the same dataset, columns and scoring.

There's no judge-model field here. You set the judge per run, not per benchmark, so an LLM-judge benchmark uses whichever judge the run is given.

### Archiving and deleting

**Archive** hides a benchmark from the catalog, and past runs keep working. You can undo it, so it's the one to use once a benchmark has been run.

**Delete** is only offered while nothing has ever used the benchmark, so it's for one you created by mistake. Once any run has referenced it, whether still running or long finished, deleting is refused and you're pointed to archive instead. Removing it would strip it from those runs' benchmark lists and leave their results orphaned.

## The 3-step NEW EVALUATION wizard

![The evaluation wizard: select benchmarks, configure, then run](../../../../assets/screenshots/dev-eval-new-wizard.png)

The wizard works the same for built-in and custom benchmarks:

### Step 1 — Select

Pick one or more benchmarks. Selecting several runs them as a batch. Where a benchmark has subsets, its chip has a dropdown to run **All** or one subset.

### Step 2 — Configure

- **Target**: what you're evaluating: a **Model**, an **Agent** or an **Adapter**. **Adapter** scores a LoRA adapter you trained without deploying it first (the run sets up a temporary deployment). A training run's **Evaluate** button preselects its adapter.
- **Compare model**: an optional second target. Set one and the run scores both, and the report adds per-subset deltas between them. See [A/B evaluation](#side-by-side-ab-evaluation).
- **LLM Judge**: if the benchmark uses an LLM judge (most do for subjective metrics):
  - **External**: OpenRouter / Anthropic / OpenAI / your endpoint, with a base URL and an API key.
  - **Colocated**: runs the judge on GPUs in the eval pod, so it needs no API key. Give it a judge model id from Hugging Face or the Data Hub. The run waits for the judge to load, and a **GPUs** setting picks how many GPUs the judge gets.
- **Pass threshold**: shown for benchmarks scored on a graded scale. It's out of 10, defaults to 8.0, and a sample scoring at or above it counts as a pass.
- **Subset (optional)**: one field for the whole run. Enter a sample count (e.g. `100`) for a quick run. Leave it blank for the full set. The count becomes each benchmark's sample limit.

The wizard doesn't ask for few-shot counts or MCP service credentials. To set them, click **Save as draft** on the last step, then open the run's **Config** tab. There you'll find, per benchmark, **Limit**, **Few-shot**, the subsets, and **MCP Services** for benchmarks that drive real services (MCPMark, for one).

Judge API keys and MCP credentials are stored on the server and never sent back to the browser. The form only shows whether a key is set, so reopening a run doesn't reveal it. That's also why copying a run doesn't carry the judge key over. Enter it again on the copy.

### Step 3 — Run

Check the summary (**Target**, **Judge**, **Pass threshold**, **Samples** and the time estimate), then click **Start evaluation →**, or **Save as draft** to start it later.

## Run lifecycle

Creating and running are **two steps**. The wizard first saves the run as a **draft** (`POST /api/eval-runs`), then launches it (`POST /api/eval-runs/{id}/start`). Both calls return `402` if the project's plan doesn't include evaluations. Evaluation runs don't use credits, so an empty credit balance won't block one. The exception is an **Adapter** target: its temporary deployment uses compute credits like any deployment, so an empty balance can stop it from starting.

- **Edit**: you can edit a run until it starts. `PATCH` returns `409` on a running one. Switching a run's target between a model and an agent clears the one you switched away from.
- **Stop**: `POST /api/eval-runs/{id}/stop` halts a running eval.
- **Copy**: `POST /api/eval-runs/{id}/copy` clones a run's configuration into a fresh draft. It's the quick way to re-run against a different target. The judge API key isn't copied.
- **Delete**: removes the run.

A benchmark that fails is recorded as **failed** rather than as a zero score, so you can't mistake a crashed benchmark for a model that got everything wrong. Logs are at `GET /api/eval-runs/{id}/logs`, with credentials scrubbed out.

## What an evaluation produces

Each run produces a report with:

- **Overall score**: pass rate / accuracy / weighted score
- **Per-sample breakdown**: which samples passed or failed, with the model's actual output
- **Comparison**: side-by-side scores, if you ran the same benchmark on a previous model
- **Pass-rate drift**: on a run with a compare model, a tile shows the pass-rate difference between the two in percentage points. There are no drift alerts.

### Watching a run and filtering the list

While a run is going, its page shows live progress: how many rows have been scored out of the total, the score so far, the pass rate so far, and an estimate of the time left. Rows the runner couldn't score are counted as errored. The run list's status filter offers **All statuses**, **Completed**, **Running**, **Queued**, **Failed**, **Cancelled** and **Draft**.

### Export a report

You can export a finished run as a standalone report with `GET /api/eval-runs/{id}/export?format=html` (or `format=md`). The download bundles the run's scores, compare/previous deltas and metadata (model, judge, compute, duration) into a single HTML or Markdown file you can share outside Studio.

## Leaderboard

The **Leaderboard** button appears once the project has a run. It shows the latest score per model on each benchmark, across the project's completed evaluations. The same data is at `GET /api/leaderboard`.

## Side-by-side: A/B evaluation

You'll often want to compare two versions of your agent. A single run can do this for you, so you don't have to stitch two runs together.

1. Build a Custom Benchmark from your 👎 corpus.
2. Start a run against `agent-v1` (current production), and set `agent-v2` (the candidate) as the **compare model** in Step 2.
3. The run scores both targets against the same benchmark.
4. The report breaks results down per subset, with the delta between the two, so you can see where v2 wins and where it regresses.

If v2 is better overall and doesn't get worse on critical cases, promote it.

See [Use cases → A/B evaluation](/develop/use-cases/).

## LLM judge — when you need one

Many benchmarks have objective metrics (a test passes or fails, a math answer matches or doesn't). Subjective benchmarks (helpfulness, tone, completeness) need an LLM judge. Keep in mind:

- A more capable judge tells answers apart better, but costs more.
- Using the same judge for all your evals keeps scores comparable over time.
- Be open about the judge's prompt. The judge's bias becomes your bias.

## REST API

Runs live under `/api/eval-runs`, the benchmark catalog under `/api/benchmarks`, and the ranked view under `/api/leaderboard`. Create and start are separate calls.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/eval-runs` | List runs |
| `GET` | `/api/eval-runs/{id}` | Run detail |
| `POST` | `/api/eval-runs` | Create (draft). `402` if the plan lacks evaluations |
| `PATCH` | `/api/eval-runs/{id}` | Edit a run. `409` while it's running |
| `DELETE` | `/api/eval-runs/{id}` | Delete a run |
| `POST` | `/api/eval-runs/{id}/copy` | Clone the config into a new draft |
| `POST` | `/api/eval-runs/{id}/start` | Launch: `402` if the plan lacks evaluations |
| `POST` | `/api/eval-runs/{id}/stop` | Stop a running eval |
| `GET` | `/api/eval-runs/{id}/scores` | Per-benchmark scores |
| `GET` | `/api/eval-runs/{id}/samples` | Per-sample breakdown |
| `GET` | `/api/eval-runs/{id}/logs` | Run logs, with credentials scrubbed |
| `GET` | `/api/eval-runs/{id}/export` | Export report (`?format=html` or `md`) |
| `GET` | `/api/eval-runs/history/scores` | Score history across runs |
| `GET` | `/api/benchmarks` | Benchmark catalog (`?project_id`, `?include_archived`) |
| `POST` | `/api/benchmarks` | Create a custom benchmark |
| `POST` | `/api/benchmarks/{id}/archive` | Archive a custom benchmark |
| `POST` | `/api/benchmarks/{id}/restore` | Restore an archived benchmark |
| `DELETE` | `/api/benchmarks/{id}` | Delete. `409` if any run has used it |
| `GET` | `/api/leaderboard` | Ranked cross-run leaderboard |

## What's next

See [Hub](/develop/features/hub/) for versioned eval reports and [Use cases](/develop/use-cases/) for end-to-end recipes.
