---
title: Datasets
sidebar:
  label: Datasets
---

A dataset is a versioned collection of examples you use for training and evaluation. Every dataset is backed by a repository in the [Data Hub](/develop/features/hub/). The training files (`train/dataset.parquet`, plus a `dataset_dict.json` split manifest) live there, and the dataset's metadata (name, format, status, stats, PII scan, pipeline) lives in the platform database. Creating, building and deleting datasets all go through `/api/datasets`.

## Four ways to bring a dataset

![The four dataset sources: chats, uploaded files, synthetic generation, or a Hugging Face repo](../../../../assets/screenshots/dev-dataset-sources.png)

Click **NEW DATASET** (or **+ New dataset** if the list is empty) to open the source chooser at `/studio/datasets/create`. It's a grid of cards, each leading to its own builder page:

| Card | Builder page | What it does | Backend |
|---|---|---|---|
| **From chats** | `/studio/datasets/from-chats` | Turn real agent conversations into supervised training pairs. | `POST /api/datasets/from-conversations` |
| **Upload files** | `/studio/datasets/upload` | Bring your own JSONL / JSON / CSV / Parquet file. | `POST /api/datasets/upload` |
| **Generate synthetic** | `/studio/datasets/synthetic` | A teacher model generates and a judge model filters. | `POST /api/datasets/synthetic` → pipeline run |
| **Import repository** | `/studio/datasets/import` | Pull a dataset repo from the Hugging Face Hub. | `import_dataset` compute job |

The datasets list also has an **Import from chats** button that jumps straight to the from-chats builder, and **Source** / **Status** filters (All sources · Chats · Expert traces · Synthetic · Upload; All statuses · Ready · Draft · Building · Error · Cancelled).

Every dataset shows up in your list as `building`, then `ready` once it's finished, versioned in the Data Hub.

---

## 1. From Conversations

This is the most common source: a dataset built from real agent traffic. Two builder pages share it, a simple form and an advanced form with more filters, and both call the same endpoint.

### From chats (simple) — `/studio/datasets/from-chats`

![Building a dataset from chats: agents, time range, quality and channel filters, and the two formats](../../../../assets/screenshots/dev-dataset-from-chats.png)

This is the form behind the list's **Import from chats** button. If you arrive from a Sessions selection, it's pre-filled with those chats. Otherwise it draws from the project's recent chats and starts with the agent that has the most matching chats.

Fields:

- **Dataset name** (required, lowercase with hyphens, used as the repo name). Pre-filled as `<agent>-sft-v1`.
- **Agents**: chips for the agents to draw from. Pre-filled from your selection. Add or remove agents to widen or narrow the dataset.
- **Filters**: two checkboxes, *Only good chats (no crashes, denials, overrides or thumbs-down)* (on by default) and *Drop examples with fewer than 3 words of user or assistant text* (off by default).
- **Format**: **Conversations with tools** (the default) keeps one row per chat, with messages, tool calls, tool results and reasoning. **Text-only SFT pairs** makes one prompt and reply row per answered question, and drops tool activity, reasoning and earlier context.
- **Scrub PII**: off by default. See [PII scrubbing](#pii-scrubbing) below.
- The summary at the top reads **N chats selected**.

The page fetches at most the newest 500 chats per agent, and tells you when an agent's list was cut short. A build can send at most 500 chats. Above that, the summary line asks you to remove an agent or tick **Only good chats**, and **Quick build** and **Save draft** stay disabled.

There are two buttons. **Save draft** saves the form as a draft dataset without building it (see [Drafts](#drafts)), and it works even with zero chats. **Quick build** starts the build straight away. You can leave the page while it runs without stopping it. But a from-chats build can't be cancelled once it's started, and you can't pick it back up on screen: reloading during a build takes you to the datasets list, while the build carries on in the background.

### From chats (advanced) — `/studio/datasets/new`

The advanced builder starts from the dashboard's "Raw material" selection or from a Sessions selection. It shows a banner for the chats you brought with you and a list you can trim.

Fields:

- **Dataset name** (lowercase with hyphens, used as the repo name).
- **Agents**: chips pre-filled from the chats you brought. Add more agents to widen the dataset.
- **Time range**: Last 24 hours / 7 days / 30 days / All time.
- **Quality**: pills for **👎 Negative** · **👍 Positive** · **Flagged** · **All**. These map to real session quality flags. Negative means a thumbs-down response, Positive a thumbs-up response, and Flagged any policy denial, expert override, crash or thumbs-down. The **Format** row shows a *Recommended for 👍 chats* or *Recommended for 👎 chats* badge to match.
- **More filters**: **Channel** and **Skill** selects, with options taken from the matching sessions.
- A live **N chats selected** count, plus the list of chats you brought (you can remove any row).
- **Format**: the same two choices, **Conversations with tools** (the default) and **Text-only SFT pairs**. Preference pairs need two replies to the same prompt, and a chat holds one, so only the synthetic generator makes them.

Click **Build dataset**.

### What actually happens

Both forms POST to `/api/datasets/from-conversations`. The request carries `project_id`, `display_name` and exactly one source: either `session_ids` (the from-chats page sends the ids it's showing you) or `agent_id` + `num_sessions` (the dashboard builder). Three options come along too:

- **`format`**: `conversation` for **Conversations with tools**, `sft` for **Text-only SFT pairs**.
- **`min_words`**: set by *Drop examples with fewer than 3 words of user or assistant text*. Turns below the threshold are dropped, and a session is thrown out entirely unless at least one user → assistant pair survives, so you never get an answer without its question.
- **`scrub_pii`**: set by the **Scrub PII** toggle.

The server goes through the selected sessions and writes the rows as a single parquet file in a new Hub repo. With **Conversations with tools**, each chat becomes one OpenAI-style `messages` row that keeps tool calls and tool results. With **Text-only SFT pairs**, each answered question becomes one prompt and reply row, and tool turns are dropped. This all happens synchronously. At typical session counts it finishes within the request.

The advanced form's Quality / Channel / Skill / Time-range filters decide which sessions are sent.

## 2. Upload file — `/studio/datasets/upload`

Bring your own file. The form has these fields:

- **Dataset name** (required, lowercase with hyphens). Pre-filled from the file name.
- **Files**: a dropzone (or *browse files*) for a single file.
- **Scrub PII**: off by default. See [PII scrubbing](#pii-scrubbing) below.

### Accepted formats

**JSONL, JSON, CSV, or Parquet.** The dropzone gets this list from the server (`GET /api/datasets/upload-formats`) instead of hardcoding it, so it always matches the validator. The validator in turn matches the Data Hub stats-worker's converter, so the platform never accepts a format it can't mirror to parquet.

A single upload is capped at **1 GiB**. The limit is checked before anything is written to the database or the Hub.

### What the page detects

Once you add a file, the page inspects it in your browser and shows what it found: the **format**, the inferred **schema** and the **row count**:

| File | Schema shown | Row count |
|---|---|---|
| JSONL / JSON | `prompt / completion`, `chat / messages`, `instruction / output`, the first three keys, or `records` | Non-empty lines |
| CSV | `N columns` | Lines minus the header |
| Parquet | `columnar` | Read from the file's footer |

Parquet is read as binary, and only the footer is fetched rather than the whole file, so even a large file shows its true row count without being parsed in the browser. If the footer is truncated or unusual, no count is shown. The upload isn't blocked, and no number is made up.

### Validation

The server rejects a file the trainer couldn't use, with a `422` and a specific reason. Each row must have one of four recognised shapes:

- **messages**: a `messages`, `conversation`, or `conversations` column.
- **preference**: a prompt column (any of the query aliases below, either a string or a list of turns) plus `chosen` and `rejected`, both plain strings. This is the shape DPO trains on.
- **pair**: a query column plus a response column (`instruction`/`output`, `question`/`answer`, `prompt`/`completion`, and the other aliases the trainer itself resolves).
- **text**: a single text-like column. It uploads, but SFT learns nothing from it: each row becomes a user turn with no reply, and SFT trains only on replies.

A dataset also needs **at least 2 usable rows**, because you can't make a valid training split from fewer. Validation checks the first 50 rows.

### Preference (DPO) uploads

A preference upload is stored as `dpo`, and everything else as `sft`.

A file with `chosen` and `rejected` and no usable `messages` column or prompt/response pair is refused when:

- `chosen` and `rejected` are lists of messages instead of strings (DPO training needs strings)
- there's no prompt column (a prompt embedded in both answers isn't supported)

KTO-style rows (a prompt, a `completion` and a true/false `label`) are refused unless the file is already detected as conversations or preference pairs. Use paired `chosen`/`rejected` data, or rename `label` if it means something else.

A file with a usable `messages` column beside `chosen`/`rejected` uploads as conversations (`sft`), not as preference pairs.

### What happens on build

**Build dataset** uploads the file (multipart `POST /api/datasets/upload` with `project_id`, `display_name`, `scrub_pii`, and the file as `content`). The server creates the dataset (`kind=user`, `source=manual`) with `building` status and returns straight away with the dataset and a job id, which Studio polls. The Hub work happens afterwards in that background job. It puts the file under `train/<filename>`, writes a `dataset_dict.json` that registers the `train` split, records the text column so token stats can be computed, commits, and sets the dataset to `ready`. Its format follows the detected shape (see [Preference (DPO) uploads](#preference-dpo-uploads)).

Uploaded columns are kept. If a key is missing from the first row but present in later rows, the column is still kept, because the parquet schema is built from the keys of every row, not just the first.

You can cancel an upload while it runs. **Cancel build** aborts the transfer, cancels the job on the server and deletes the partial dataset.

## 3. Synthetic generation — `/studio/datasets/synthetic`

The teacher → judge flow, shown as three pipeline chips: **Teacher generates → Judge scores → Keep above threshold**.

Fields:

- **Dataset name** (required).
- **What should the data teach?** (required): a short brief the teacher model uses as its generation prompt (saved as the dataset description).
- **Teacher model** (required): the strong model that writes the samples (picked from the project's deployed models).
- **Judge model** (required): scores each sample, and low scorers are dropped.
- **Topics to cover** (optional): comma-separated. Each row is generated for a randomly picked topic, so outputs vary. Leave it blank and samples may repeat when you generate a lot of them.
- **Samples to generate** (default `5000`).
- **Quality threshold** (default `0.8`, range 0–1).
- **Format**: **SFT pairs** (two columns, instruction and response, for SFT training) or **Preference pairs** (three columns, prompt, chosen and rejected, for DPO).

**Save draft** stores the recipe as a [draft](#drafts) without running it. **Quick build** does four things. It calls `POST /api/datasets/synthetic` to create an empty dataset (`kind=synthetic`, `status=building`) and an empty Hub repo, builds a runnable starter pipeline from your answers, saves it, and starts the run. You land on the dataset's **PIPELINE** tab with the run already going.

Here's the starter pipeline it builds:

| Column | Type | Purpose |
|---|---|---|
| `topic` | Sample from distribution | Only when you list topics. It adds variety: the generator uses it as a starting point, and it's dropped from the output instead of ending up in the training data. |
| `instruction` | Generate with LLM (Text) | One realistic user request, written by the teacher at temperature 1.0. |
| `response` | Generate with LLM (Text) | The ideal assistant reply to that request, written by the teacher at temperature 0.7. |
| `quality` | Judge with LLM | The judge scores the pair against a rubric, 1–10. |

Your 0–1 quality threshold becomes the run's minimum score on that `quality` column (`0.8` → a cutoff of 8), and deduplication is on. After that it's an ordinary pipeline. Open the Pipeline tab to edit the columns, run it again, or extend it.

## 4. Hugging Face import — `/studio/datasets/import`

Fields:

- **Repository** (required): a Hugging Face Hub search box. Enter it as `org/name` (e.g. `tatsu-lab/alpaca`).
- **Subset** (optional): config / subset name, if the dataset has one.
- **Access token** (optional): `hf_…`, only needed for private or gated repos.
- **Destination branch**: a branch combobox. The branch is created in the Data Hub if it doesn't exist (defaults to `main`).
- **Destination folder** (optional): leave it empty to import at the repo root.

The page checks the repository as you type and blocks the import if it can't succeed:

- **Script-based datasets aren't supported.** A repo with a loading script is refused.
- **Multi-config datasets need a Subset.** If the repo declares configs, pick one before submitting.

**Import dataset** starts an `import_dataset` compute job (params: `hf_repo_id`, `hub_repo_id`, `hub_branch`, and optional `hub_path` / `hf_token` / `hf_dataset_subset`). It's a compute job, not a `/api/datasets` call, so track it in **Compute → Workload Queue**. On the Free plan you'll see an Upgrade prompt instead.

---

## PII scrubbing

**Scrub PII** appears on the upload and from-chats builders. It's **off by default**, and it can't be undone: matches are replaced with a placeholder tag in the stored data and no raw copy is kept.

Detection uses regexes only, with no named-entity recognition on purpose. That means no model dependency, and names that are useful training signal never get caught by mistake. **Names are never detected or removed.** It covers:

| Detected | Replaced with |
|---|---|
| Email addresses | `[EMAIL]` |
| US phone numbers, international phone numbers | `[PHONE]` |
| US Social Security numbers | `[SSN]` |
| Romanian CNPs | `[CNP]` |
| IBANs | `[IBAN]` |
| Credit-card numbers | `[CREDIT_CARD]` |
| IPv4 addresses | `[IP]` |

A false positive would corrupt your data for good, so the scrubber would rather miss a match than replace something it shouldn't. Every candidate must pass three separate checks: a validator for its type (a Luhn checksum for cards, mod-97 for IBANs, the control digit for CNPs, in-range octets for IPs), a check on the text just before the match (so `version 1.2.3.4` isn't read as an IP), and a token check (so a match can't be cut out of a longer identifier). The trickiest case is a bare run of digits. An unpunctuated ten-digit number looks exactly like a timestamp or an order id, so a phone number is only replaced if it has phone-style punctuation or a `phone` / `call` / `fax` label nearby.

Detection runs whether or not you scrub, and the result is stored with the dataset. The PII tile on the detail page reports it:

| Tile | Meaning |
|---|---|
| **Not scanned** | No scan has run for this dataset, including anything created before scanning existed. |
| **None found** | Scanned, and clean. |
| **N removed** ("PII scrubbed") | Scanned with the toggle on. N matches were replaced. |
| **N found** ("PII · not scrubbed") | Scanned with the toggle off. N matches are still in the data. |

The scan is informational only. If detection fails, the dataset is still created and reads **Not scanned**, so the build doesn't fail.

## Token stats

The **Tokens** and **Avg length** figures are measured from one rendered column per row, the formatted training example as a chat-shaped string, instead of being summed across columns. A pair row is rendered as the two-turn conversation it becomes at training time, so it's measured the way the trainer will actually read it.

These counts are an approximation, not a tokenizer's output. The real chat template belongs to the model and the trainer applies it at training time, so a count taken at upload can't match any one model exactly and doesn't try to. Use them to get a sense of scale.

Token stats are computed for chat uploads, pair uploads, single-text uploads, from-chats builds, Hugging Face imports and synthetic datasets. They only apply going forward: datasets created before their path gained stats aren't backfilled and keep showing an em dash.

---

## Dataset detail page

![A dataset’s overview: row and token counts, PII scan, and its provenance](../../../../assets/screenshots/dev-dataset-detail.png)

Open a dataset to see up to five tabs: **Overview**, **Samples**, **Configuration**, **Pipeline** and **Repository**. **Configuration** only appears for datasets with a recorded recipe: those built from conversations or synthetic generation, and their clones. Uploads, imported repositories, expert traces and older datasets don't have one. **Pipeline** is for editors only. Viewers see the recipe on **Configuration** instead.

### Overview

Four stat cards across the top:

- **Rows**: the measured row count, with the format underneath.
- **Tokens**: the total for the whole dataset, "after formatting". See [Token stats](#token-stats).
- **Avg length**: tokens per sample.
- **PII**: the scan result. See [PII scrubbing](#pii-scrubbing).

A ready dataset then shows a **This dataset is ready to use.** banner with two buttons. **Train on this →** opens the new-run wizard with this dataset already selected. **Use as benchmark →** opens the custom-benchmark form in Evaluations with this dataset already chosen. Both are disabled for viewers.

Below that, two cards:

**Details**: Source (for a from-chats dataset, `N chats · <agent>`), Format, Created, Visibility, Created by.

**Quality**:

| Row | What it shows |
|---|---|
| **PII** | The same scan result as the stat card. |
| **Deduplicated** | `Yes · N removed`, or `No duplicates`. |
| **Avg length** | Mean tokens per sample. |
| **Longest sample** | Max tokens in any sample. |
| **Empty / malformed** | Input rows that were empty or malformed and won't become training examples. It's a data-quality warning and is **not** subtracted from the row count. An em dash means the count wasn't measured. It's recorded for new datasets only, not backfilled. |

The figures come from `GET /api/datasets/{id}/stats`, which the Data Hub's stats worker computes on each commit to the underlying repo. Until the first commit is processed, you'll see "Stats haven't been computed for this dataset yet." The PII rows are the exception: they read the dataset's own stored scan, not the stats bundle.

### Samples

Shows the first 20 rows through `GET /api/datasets/{id}/samples?limit=20&split=<split>`. A split selector switches between splits (default `train`, or the first available). Rows that follow the SFT/DPO chat convention show as instruction → response, and other rows fall back to a plain key-value column view.

🚧 Known issue: the header counter sometimes shows N samples while the Samples tab shows 0 rows. To fix it, navigate away and come back.

### Configuration

The recipe the dataset was built from. For a chats dataset, that's its agents, quality, time range, channel, skill, minimum words, format and PII setting. For a synthetic one, it's the teacher and judge models, temperatures, dedup and format. While the dataset is a draft, editors can change it and press **Save changes**. Once it's built, the tab is a read-only record, and it's always read-only for viewers.

### Pipeline

A DataDesigner canvas for building a generation or transformation pipeline. This is where synthetic datasets are actually made. The header sets the **target row count** and **default model**, and the column palette adds **Seed column**, **Sample from distribution**, **Generate with LLM (Text / Structured / Code)**, **Judge with LLM**, **Compute from expression** and **Validate** columns. Edits save automatically (`PUT /api/datasets/{id}/pipeline`). **Preview** runs 1–200 rows without committing (`POST .../pipeline/preview`). **Run** generates the full target (`POST .../pipeline/run`, tagged `run-<timestamp>`) and commits it to the repo. Preview and run execute as managed compute jobs, with logs at `/api/datasets/pipeline-jobs/{jobId}/logs`.

### Repository

The underlying Hub repo, with its files, commits, branches and tags. It works like any other Data Hub repo.

## SFT vs Preference vs Conversation formats

### SFT format

```jsonl
{"messages": [
  {"role": "system", "content": "You are..."},
  {"role": "user", "content": "How do I..."},
  {"role": "assistant", "content": "Here's how...", "tool_calls": [...]},
  {"role": "tool", "tool_call_id": "tc_1", "content": "..."},
  {"role": "assistant", "content": "..."}
]}
```

Used for supervised fine-tuning. Each line is a complete conversation.

### Preference format

```jsonl
{
  "prompt": "Explain transformers",
  "chosen": "Detailed accurate explanation...",
  "rejected": "Incorrect explanation..."
}
```

Used for preference learning (DPO, RLHF). You need both a good and a bad example for each prompt.

### Conversation format

Raw transcripts for analysis. Not used directly for training.

## Drafts

A draft is a dataset recipe that hasn't been built yet, so it has no rows. Its status is **Draft**.

- **Create one.** Press **Save draft** on the from-chats or synthetic page, or **Clone** an existing dataset.
- **Clone.** The header of a dataset's detail page has a **Clone** button. It asks for a name (default `<name>-copy`), then creates a draft with the same source, filters and format. A synthetic dataset's pipeline is copied too, including hand edits. Nothing is built until you press **Build**. A built dataset's configuration is frozen, so cloning is how you get "the same recipe with one thing changed". Datasets without a recorded recipe (uploads, imported repositories, expert traces and older datasets) have no **Clone**. Editors only.
- **Edit and build.** A draft opens on its **Configuration** tab. Change the recipe, then press **Build** in the header (**Generate** for a synthetic draft, which starts a generation run). The **Samples** tab says "No samples yet" until then.
- **Failed or cancelled builds.** A dataset whose build errored or was cancelled before writing any rows is treated like a draft, so **Build** or **Generate** comes back.

## Datasets for evaluation

![The dataset list, filterable by source and status](../../../../assets/screenshots/dev-datasets-list.png)

When you want a dataset for **evaluation** rather than training, use:

- **From Conversations** filtered by 👎: your worst cases become an eval / regression set.
- **From Conversations** filtered by 👍: your best cases become regression checks.
- **Upload file** with edge cases you've written by hand.

On a ready dataset, **Use as benchmark →** (Overview tab) opens the [custom benchmark](/develop/features/evaluations/#custom-benchmark-builder) form with that dataset already chosen.

Then reference this dataset in the [Evaluation](/develop/features/evaluations/) wizard.

## Delete

Before deleting, the platform checks whether the dataset is in use (`GET /api/datasets/{id}/in-use`). If an active training or synthetic run references it, deletion is blocked with a conflict. Stop the listed runs from their detail pages first.

Otherwise the platform cancels any running pipeline job and any upload in progress, removes those job rows and their log archives, deletes the dataset, and removes the backing Hub repo.

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/datasets` | List (`?project_id`, `?kind`, `?limit`) |
| `GET` | `/api/datasets/{id}` | Detail |
| `POST` | `/api/datasets` | Create (generic) |
| `PATCH` | `/api/datasets/{id}` | Update metadata |
| `DELETE` | `/api/datasets/{id}` | Delete (with in-use check) |
| `GET` | `/api/datasets/{id}/in-use` | List active + historical references |
| `GET` | `/api/datasets/upload-formats` | File extensions the upload validator accepts |
| `POST` | `/api/datasets/from-conversations` | Build from sessions (`session_ids`, or `agent_id` + `num_sessions`) |
| `POST` | `/api/datasets/upload` | Upload a file (multipart) |
| `POST` | `/api/datasets/synthetic` | Provision a synthetic dataset shell |
| `POST` | `/api/datasets/expert-training` | Provision a collected-training-data dataset + run |
| `GET` | `/api/datasets/{id}/stats` | Overview stats |
| `GET` | `/api/datasets/{id}/samples` | Preview samples (`?split`, `?limit`) |
| `GET` / `PUT` | `/api/datasets/{id}/pipeline` | Read / save pipeline config |
| `POST` | `/api/datasets/{id}/pipeline/preview` | Preview run (1–200 rows) |
| `POST` | `/api/datasets/{id}/pipeline/run` | Full generation run |
| `GET` | `/api/datasets/{id}/pipeline/active` | In-flight pipeline job, if any |
| `GET` | `/api/datasets/{id}/pipeline/jobs/{jobId}` | Pipeline job state |
| `POST` | `/api/datasets/{id}/pipeline/jobs/{jobId}/cancel` | Cancel a pipeline job |
| `GET` | `/api/datasets/pipeline-jobs/{jobId}/logs` | Tail pipeline job logs |

Hugging Face imports run as an `import_dataset` job through the compute API, not a `/api/datasets` route.

## What's next

See [Training](/develop/features/training/) to fine-tune on a dataset, and [Evaluations](/develop/features/evaluations/) to test with one.
