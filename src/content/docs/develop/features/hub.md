---
title: Data Hub
sidebar:
  label: Data Hub
---

The Data Hub is **Git for data**. Every artifact your project produces, whether a skill, a dataset, a model, a knowledge base or a training experiment, is stored as its own **versioned repository** with branches, commits and tags. The Hub runs on **surogate-hub**, an open-source versioned object store, so a repo behaves like a git repo that holds data files instead of source code.

Open it from **Develop → Data Hub** (`/studio/hub`). The page lists every repository in your active project. Click one to browse its files, history, branches and versions.

Each repository is named `{namespace}/{name}`. The namespace is a fixed, opaque prefix per project: `p-` followed by the first eight characters of the project id (see `core/hub/naming.py::project_hub_namespace`). You only see the projects you're a member of, so `GET /api/hub/repositories` lists only repos under your projects' namespaces.

## What's stored in the Hub

![The Data Hub, searched for one project's repositories: a knowledge base and a skill](../../../../assets/screenshots/dev-hub-repos.png)

Every repo carries a `metadata.type` tag, so the Hub UI and the rest of the platform can tell repos apart. The types are defined in `core/hub/surogate_hub.py`:

| `metadata.type` | Repo name pattern | Contents |
|---|---|---|
| `skill` | `{ns}/skill-{name}` | Agent skills (and experts) |
| `dataset` | `{ns}/ds-{uuid}` (or import name) | Versioned training corpora |
| `model` | `{ns}/{import-name}` | Model weights and config |
| `knowledge_base` | `{ns}/kb-{slug}-{id8}` | Compiled wiki and raw sources |
| `experiment` | `{ns}/{slug}-{id8}` | Training runs (one branch each) |
| `environment` | `{ns}/env-{id}` | RL / eval environment definitions |
| `agent` | `{ns}/agent-{id12}` | Per-agent runtime bundle (internal; shown as *Deprecated* in the UI) |

The naming helpers all live in `core/hub/naming.py`. Here's what each type stores, according to the code:

### Skills

A skill repo holds a single `SKILL.md` at its root, with YAML frontmatter (name, description, trigger, tags, allowed tools) and the instruction body, plus any supporting files the skill bundles. Serializing and writing to the Hub both go through `core/hub/skill_md.py` (`SKILL_FILE_PATH = "SKILL.md"`), so the copilot and the REST routes produce identical files. When a shared-runtime agent is published, `core/hub/agent_bundles.py` copies each attached skill's `SKILL.md` and supporting files into the agent's bundle repo.

### Experts

An expert is a skill whose `SKILL.md` frontmatter carries `type: expert` (see `render_skill_md` in `skill_md.py`, which sets `frontmatter["type"] = "expert"` and adds `base_model`, `model`, `endpoint`, and generation config). It lives in a `skill`-typed repo, because experts aren't a separate repo type.

### Datasets

A dataset repo stores its rows as Parquet: `train/dataset.parquet` with a co-located `manifest.json`, plus a `train/data.parquet` mirror that readers query (`core/hub/datasets.py`, constants `DATASET_PATH`, `MANIFEST_PATH`, `MIRROR_TRAIN_SPLIT_PATH`). Datasets created in the app get a `ds-{uuid}` repo, and synthetic `/collect` runs append new examples and commit them. Datasets imported from Hugging Face keep the name chosen at import.

### Models

A model repo holds the model's files: weights plus `config.json` / `generation_config.json` (read back by `core/hub/model_info.py::parse_hub_ref` and the config reader). Models come from importing from Hugging Face (**Import**) or from training. The repo name comes from the import (`hub_repo_id`) rather than a fixed pattern, and the import task tags it `type: model` (`core/compute/managed_tasks.py`).

### Knowledge bases

Each knowledge base is a repo (`kb-{slug}-{id8}`, `metadata.type = knowledge_base`). Raw uploads go under `raw/{source_id}/{filename}`. The compiled wiki lives under `wiki/`, with `index.md` (table of contents), `summaries/` (one page per source) and `concepts/` (cross-document synthesis with `[[wikilinks]]`). Compiles run on a temporary `compile-<job_id>` branch and merge into `main` when they succeed, so `main` always matches the live wiki that agents query (`core/hub/knowledge.py`). Manage these from the **Knowledge Bases** page instead of editing files directly.

### Training experiments

An experiment is a repo (`metadata.type = experiment`); **each training run is a branch** (`run-{slug}-{id8}`). While a run executes, it writes artifacts to its own branch. When the run ends, the monitor commits the branch and **tags it with the run name**. That tag is the permanent, immutable handle to the run's artifacts. The repo's `README.md` gains a bullet for each completed run under a `## Training Runs` heading (`core/hub/training.py`).

### Environments

An environment repo (`env-{id}`, `metadata.type = environment`) stores the definition of an RL / evaluation environment (`core/hub/environments.py`).

## Anatomy of a repository

Every repo, whatever its type, has the same git-like structure:

- **Objects (files)**: the artifact contents, addressed by path.
- **Commits**: the version history on a branch.
- **Branches**: parallel lines of work. `main` is the default. Experiments branch once per run, and KB compiles once per job.
- **Tags**: immutable named versions (`v0.1.0`, a training run name, an agent bundle `v1`/`v2`).
- **Refs**: a branch or tag id. You pass a `ref` to fetch objects or commits at a specific version.

Artifacts are referenced elsewhere in the platform with a **hub_ref** string of the form `namespace/repo@branch[:sub]`, where `:sub` optionally points at a folder or a single file (`core/hub/hub_ref.py`). A model attached to a serving deployment, a skill attached to an agent and a dataset attached to a training run are all stored as one of these refs, which pins both the repo and the exact branch or tag.

## The repo detail page

![A repository at a branch, with its files, commits, branches and tags](../../../../assets/screenshots/dev-hub-repo-files.png)

Click any repo on the Hub to open its explorer. Across the top you'll find:

- a **URI breadcrumb** for navigating up the object tree, and
- a **ref combobox** grouping **Branches** and **Tags**. Switch it to view the repo at any version.

Below that are the tabs:

- **Files**: the objects in the current ref and directory (name, size, count). Click a file to view it inline. Markdown is rendered, code is highlighted, images get a preview, and structured data shows as a table.
- **Commits**: history for the current ref, with author, message and relative time.
- **Branches**: the branch list. Select one to switch the view.
- **Tags**: the versioned tags.
- **Info**: repo metadata (id, type, default branch, tags).

When you select a **tag** (an immutable, read-only ref), the branch and tag tabs collapse into a single **Commits** view, since there's nothing to branch from a tag.

Model repos also show a **lineage sidebar** and a **Train** button, which opens a fine-tune dialog with `{repo}@main` already filled in as the base model.

## Why versioned data matters

Versioning means every improvement to an agent is kept and can be audited:

- **Reproducibility**: a session records which version of each skill, KB and model it used. Skill bundles are tagged `v1`, `v2`, … on every publish, and the runtime fetches by version (see `agent_bundles.py`). If a problem shows up, you can re-run against exactly the same versions.
- **Rollback**: every version is kept as a commit or tag, so you can roll a skill or model back to a known-good version without losing the newer one.
- **Bisect a regression**: a `hub_ref` pins `repo@branch-or-tag`, so you can point an agent back at a specific older version and ask the failing question again to see whether a change caused it.
- **Audit**: the commit log and tags are an immutable record of what changed, when and by whom. For training runs, the run name tag is the permanent handle to that run's outputs.

## Operations

### Create a repository

Go to **Hub → New Repository**, pick a type (Skill / Dataset / Model / Experiment / Environment), give it a name and an optional description, and create it. The repo starts with a `main` branch. On the Free plan you can only create **Skill** repos. Models, datasets, experiments and environments need a plan with the dev toolkit (otherwise the create route returns `402`).

### Import from Hugging Face

Go to **Hub → Import**, paste an HF repo id, choose model or dataset, set the destination path and branch, and import. The import runs as a background job you can track in **Compute → Workload Queue**. Files are pulled and committed to the target branch, and the repo is tagged `type: model` or `type: dataset`.

### Branch

Branches let you work on changes without touching production. Create a feature branch off `main`, edit, test, then merge.

```bash
curl -X POST "http://localhost:8888/api/hub/repositories/{namespace}/{repo}/branches?branch=feature/refactor-prompt&source=main"
```

### Tag a commit

Publishing a skill or finishing a training run tags the relevant commit automatically. You can also tag by hand:

```bash
curl -X POST "http://localhost:8888/api/hub/repositories/{namespace}/{repo}/tags?tag=v0.2.0&commit=<commit-id>"
```

### Delete a repo

Go to **Hub → repo → Delete**. The platform first checks whether the repo is in use. If a dataset or skill *owns* the repo, or a deployed model *sources* from it, the delete is refused and you're pointed to the owning page (`server/routes/hub.py`, `core/hub/repo_in_use.py`).

## REST API

Mounted at `/api/hub` (`server/app.py`). Repo path params are `{namespace}/{repository}`, and an older single-segment form is also accepted.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/repositories` | List repos across your projects |
| `POST` | `/repositories?project_id=` | Create a repo |
| `GET` | `/repositories/{ns}/{repo}` | Repo detail |
| `DELETE` | `/repositories/{ns}/{repo}` | Delete (in-use pre-flight) |
| `GET` | `/repositories/{ns}/{repo}/in-use` | List rows bound to this repo |
| `GET` `POST` | `/repositories/{ns}/{repo}/branches` | List / create branches |
| `GET` `DELETE` | `/repositories/{ns}/{repo}/branches/{branch}` | Get / delete a branch |
| `GET` `POST` | `/repositories/{ns}/{repo}/tags` | List / create tags |
| `GET` `DELETE` | `/repositories/{ns}/{repo}/tags/{tag}` | Get / delete a tag |
| `GET` | `/repositories/{ns}/{repo}/refs/{ref}/commits` | Commit history on a ref |
| `GET` | `/repositories/{ns}/{repo}/commits/{commitId}` | Single commit |
| `GET` | `/repositories/{ns}/{repo}/refs/{ref}/objects/ls?prefix=` | Directory listing |
| `GET` | `/repositories/{ns}/{repo}/refs/{ref}/objects?path=` | Object stat |
| `GET` | `/repositories/{ns}/{repo}/refs/{ref}/objects/content?path=` | Object content (text or image) |
| `POST` `DELETE` | `/repositories/{ns}/{repo}/branches/{branch}/objects?path=` | Upload / delete an object |
| `POST` | `/repositories/{ns}/{repo}/branches/{branch}/commits?message=` | Commit staged writes |
| `POST` | `/repositories/{ns}/{repo}/branches/{branch}/reset-staging` | Discard uncommitted writes |
| `GET` | `/repositories/{ns}/{repo}/branches/{branch}/diff` | Staged/uncommitted paths |
| `GET` | `/projects/{project_id}/storage` | Per-project Hub storage usage |

## What's next

See [Datasets](/develop/features/datasets/) and [Models](/develop/features/models/) for the two most common Hub repo types, [Training](/develop/features/training/) for what produces experiment repos, and [Knowledge bases](/develop/features/knowledge-bases/) for the compiled-wiki repos.
