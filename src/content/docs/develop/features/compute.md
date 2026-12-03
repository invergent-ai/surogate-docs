---
title: Compute
---

On the Compute page you connect GPU providers, so the platform can run training jobs, serve fine-tuned models and drive data pipelines for you. The platform handles Kubernetes and VM provisioning. You choose **which provider** runs what, and you can watch everything that's using compute in one place.

Find it at **Develop → Compute** (`/studio/compute`, which opens on the Cloud tab). The backend lives under the REST prefix `/api/compute` (also mounted at `/api/nebius`).

This page gives you the big picture: *what* the providers are, how bringing your own GPUs differs from using bundled compute, and what shows up in the queue. For step-by-step setup (the tabs, each provider's credential fields, browsing backend offers, and the Policies preview), see [Connect compute](/develop/features/connect-compute/).

## The three views

![The Cloud view: connected providers, active instances, and spend by job type](../../../../assets/screenshots/dev-compute-overview.png)

| View | Path | State |
|---|---|---|
| **Cloud** | `/studio/compute/cloud` | **Live.** Connected providers, active cloud instances, cloud spend, and the provider connect grid. |
| **Workload Queue** | `/studio/compute/workload-queue` | **Live.** Everything currently running on your behalf, read from real training runs, models, synthetic runs, and managed jobs. |
| **Policies** | `/studio/compute/policies` | **Preview.** Shows sample auto-scaling policies. Not wired to a backend yet. |

Only **Cloud** and **Workload Queue** appear in the tab bar. Policies is a real page in the section but isn't a tab, and nothing on it is enforced. See [Connect compute → Policies](/develop/features/connect-compute/#policies).

## Providers offered

![The providers you can connect, from the big clouds to your own SSH hosts](../../../../assets/screenshots/dev-compute-providers.png)

You can connect nine backends. Eight are managed clouds, and the ninth (**SSH / On-prem**) is for your own hardware.

| Provider | Tagline | Example instances / notes |
|---|---|---|
| **AWS** (Amazon Web Services) | Broadest GPU instance selection | P4d, P5, G5 |
| **Azure** (Microsoft Azure) | Enterprise-grade GPU VMs | NC, ND-series VMs |
| **GCP** (Google Cloud Platform) | TPUs & fast networking | A2, A3, G2 VMs |
| **RunPod** | Per-second billing GPU pods | GPU-native cloud; optional Community Cloud |
| **Modal** | Serverless GPUs, scale to zero | Serverless GPU functions |
| **Nebius** | EU-based NVIDIA GPU cloud | GPU cloud with flexible billing |
| **Oracle Cloud (OCI)** | Bare-metal RDMA GPU clusters | GPU.A10, BM.GPU shapes |
| **Vast.ai** | Cheapest GPU marketplace | Marketplace GPU rentals |
| **SSH / On-prem** | Bring your own GPU servers | Your own machines or cluster over SSH |

Click a provider card, paste your credentials and click **CONNECT**. The platform checks the connection (the button reads "Verifying connection…") before it marks the backend healthy. [Connect compute → Credentials per provider](/develop/features/connect-compute/#credentials-per-provider) lists the exact fields each provider asks for.

:::note[Free plan]
You can't connect a provider on the Free plan. The credential form is replaced by an **Upgrade** prompt (Standard, Pro, or Max). See [Connect compute → Connecting a cloud provider](/develop/features/connect-compute/#connecting-a-cloud-provider).
:::

:::caution[Billing]
Connecting a managed cloud lets the platform spin up GPU instances **billed to your account at that provider**. Every provider's connect page shows an amber note saying so, except SSH/on-prem, where you run on hardware you already own.
:::

## Local / on-prem via SSH — bring your own GPUs

The **SSH / On-prem** backend points the platform at **your own machine or cluster** instead of a managed cloud. Give it the host address and an SSH key, and the platform runs training and serving on your hardware. Nothing is billed to a cloud provider, and the connect page shows no billing note.

What you provide (full field list in [Connect compute](/develop/features/connect-compute/#credentials-per-provider)):

- **SSH user** (default `ubuntu`, must have passwordless sudo) and **SSH port** (default `22`).
- A **private key** (pasted, not uploaded).
- The **host** address.
- Optionally a **bastion / proxy jump** (its own hostname, port, user, and key) for hosts you reach through a jump box.

Each host needs Docker pre-installed, passwordless sudo, `AllowTcpForwarding yes` in `sshd_config`, and a firewall that allows SSH. GPU hosts also need CUDA 13 (driver 580 or newer) and the NVIDIA Container Toolkit. When you connect, the platform **probes each host** and reports whether it's reachable and which GPUs it found (e.g. `2× H100 (80GB) · 160GB total`), so you can check the fleet before running anything.

An SSH backend counts as a **fleet** rather than a billed cloud. In the Cloud tab its row shows a host count and a total GPU count instead of an hourly cost, and **removing it only drops the saved configuration. No hosts are touched**. You can edit a saved fleet later, and the private key is kept unless you paste a new one.

## What you can launch on connected providers

| Workload | Where it lands |
|---|---|
| **Training runs** | SFT / GRPO (and DPO/PPO) jobs. See [Training](/develop/features/training/). |
| **Model serving** | Fine-tuned models served behind OpenAI-compatible endpoints. See [Models](/develop/features/models/). |
| **Synthetic data pipelines** | Teacher/judge/worker generation. See [Datasets](/develop/features/datasets/). |
| **Knowledge-base compilation** | PageIndex compile jobs for knowledge bases. See [Knowledge bases](/develop/features/knowledge-bases/). |

When you start any of these in the UI, you pick a provider (or the bundled/local cluster). The platform handles provisioning, staging and teardown.

## Workload Queue

![The workload queue, filterable by job type, with status and location per workload](../../../../assets/screenshots/dev-compute-queue.png)

The Workload Queue is a **live** table that shows real state. It reads from four sources and merges them into one list for the project:

- **Training runs**: shown as **SFT** or **GRPO** depending on the method (SFT/DPO count as SFT, GRPO/PPO as GRPO), because GRPO has a multi-pod topology and per-pod logs.
- **Model serving**: deployed models, shown as **Serving**.
- **Synthetic runs**: expert data-generation pipelines, shown as **Synthetic**.
- **Managed jobs**: background jobs shown as **Task**, including **KB-compile** and **synthetic-data** pipeline jobs (the `TYPE` column reads the underlying job kind, e.g. `kb compile`).

Filter pills across the top narrow the list by type, each with a live count: **ALL · SFT · GRPO · SERVING · EVAL · TASK · SYNTHETIC**. Active rows come first, then the newest. The **PRI** column is a computed **queue position**. Only work that can queue (training, eval, synthetic) gets a number, and serving and tasks read `—`. Click any row to see its logs and metrics.

The full column reference is in [Connect compute → Workload Queue tab](/develop/features/connect-compute/#workload-queue-tab). Under the hood, the queue reads `/api/compute/jobs` plus the training-runs, models and synthetic-runs endpoints. There's no separate `/api/jobs` route.

## Browser warm pool (advanced)

For agents that lean on the `browser_*` tools, the first browser call usually takes ~60s while a Chromium pod cold-starts. The platform can keep a warm pool of ready browser pods to bring that down to ~2s. Later calls in the same session reuse the pod.

A cluster admin has to opt in (on the agent's CONFIG, with `browser.backend: fleet`). There's no UI toggle for it. Talk to your platform admin if you're shipping browser-heavy agents at scale.

## When to connect a provider vs use the bundled compute

By default, the platform runs agents and small inference on its own bundled compute, billed through your Surogate plan. You only need to connect a provider when you want to:

- Host a fine-tuned expert (model serving),
- Run training jobs,
- Run large synthetic-data pipelines,
- Compile large knowledge bases, or
- Manage GPU spending yourself, either on a managed cloud billed to your own account or on your own hardware through **SSH / On-prem**.

If none of those apply, you can leave the Cloud tab empty.

## Related

- [Connect compute](/develop/features/connect-compute/): the tabs, per-provider credential fields, backend offers, and the Policies preview.
- [Training](/develop/features/training/): launching training runs on connected compute.
- [Models](/develop/features/models/): serving fine-tuned models.
