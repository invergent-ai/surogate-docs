---
title: Connect compute
---

On the Compute page you connect cloud GPU providers, watch what's running and set scaling policies. This page walks you through setup: the tabs, connecting a provider, and browsing the instance types a backend offers. For *why* and *when* to connect a provider, see [Compute](/develop/features/compute/).

Find it at **Develop → Compute** (`/studio/compute`, which opens on the Cloud tab).

## The Compute tabs

The Compute header (`/studio/compute`) has a tab bar with two tabs:

| Tab | Path | What it shows |
|---|---|---|
| **Cloud** | `/studio/compute/cloud` | Connected providers, active cloud instances, cloud spend, and the provider connect grid. |
| **Workload Queue** | `/studio/compute/workload-queue` | Everything using compute right now: training, serving, eval, tasks, synthetic. |

A third view, **Policies**, lives at `/studio/compute/policies` (auto-scaling & resource policies). It isn't in the tab bar, but it's a real page in the Compute section.

### Cloud tab

The Cloud tab shows a stack of cards:

1. **Connected providers**: one row per connected backend. Each row shows the provider name and tagline, a status dot (green for healthy, amber for degraded), the instance count (host count for SSH fleets), the hourly cost (GPU count for SSH), and a **Remove** link. Removing a cloud backend disconnects it from the project and terminates its running instances. Removing an SSH fleet only drops the configuration, and no hosts are touched.
2. **Active cloud instances**: one row per running cloud instance (Kubernetes instances are left out), showing the workload name, the GPU · instance type, when it started, `$/hr`, and a **Terminate** button.
3. **Cloud spend**: a *Daily cloud spend* bar chart for the last 30 days, plus *By job type* and *By project* breakdown bars. It appears once at least one provider is connected and some spend has been recorded.
4. **Connect a provider**: the grid of provider cards (see below). Until you connect a provider, the tab shows only this grid with an empty-state note.

### Workload Queue tab

![The workload queue](../../../../assets/screenshots/dev-compute-queue.png)

A **live** table of everything running for you, built from real data. It merges four backend sources, scoped to the active project:

- **Training runs** → shown as **SFT** (SFT/DPO) or **GRPO** (GRPO/PPO).
- **Models** → shown as **Serving**.
- **Synthetic runs** → shown as **Synthetic**.
- **Managed jobs** (`/api/compute/jobs`) → shown as **Task**, including **KB-compile** (`kb_compile`) and **synthetic-data** pipeline jobs. The `TYPE`/method shows the underlying job kind (e.g. `kb compile`).

Active rows come first, then the newest. Filter pills across the top narrow the list by type, each with a live count:

**ALL · SFT · GRPO · SERVING · EVAL · TASK · SYNTHETIC**

The table columns are:

| Column | Meaning |
|---|---|
| **PRI** | Queue position. Only workloads that can queue (training, eval, synthetic) get a number. Serving and tasks read `—`. |
| **WORKLOAD** | The run / deployment name. |
| **TYPE** | Training, serving, eval, task, or synthetic. |
| **STATUS** | With a colored dot (running, queued, provisioning, etc.). |
| **GPU** | e.g. `4× H100`. |
| **LOCATION** | Where it's running (local cluster or a cloud backend). |
| **PROGRESS / ETA** | Time estimate. |
| **REQUESTED BY** | Who launched it. |

Click any row to open the workload's detail view (logs, metrics), which replaces the header.

While a workload is active, a red button at the top of the detail view stops it once you confirm in a dialog. Its label depends on the type: **Stop** for serving and eval, **Cancel run** for SFT, GRPO and synthetic runs, **Cancel** for tasks. Stopping a training run tears down its compute and keeps the run as cancelled. Once a workload has finished, the button becomes **Delete** (synthetic runs have none).

### Policies

:::note[Preview]
The Policies view is a **visual preview**. It shows sample auto-scaling policies, but the **+ New Policy** button, the per-policy **Edit** button and the enable/disable **Switch** aren't wired to a backend yet. Nothing here is live, and your changes aren't saved or enforced.
:::

The Policies view (`/studio/compute/policies`) lists auto-scaling & resource policies. A **+ New Policy** button sits in the header. Each policy is a card with:

- An enable/disable **Switch** and the policy name.
- A "Triggered N times · last: …" line.
- An **Edit** button.
- A **When** (trigger condition) / **Then** (action) pair.
- Optional **max spend** and **cooldown** values.

## Connecting a cloud provider

![The provider catalog on the Cloud tab](../../../../assets/screenshots/dev-compute-providers.png)

Click a card in the Cloud tab's **Connect a provider** grid to open the connect page at `/studio/connect-cloud?provider=<key>`.

You can choose from nine backends:

| Provider | Tagline |
|---|---|
| **AWS** | Broadest GPU instance selection |
| **Azure** | Enterprise-grade GPU VMs |
| **GCP** | TPUs & fast networking |
| **RunPod** | Per-second billing GPU pods |
| **Modal** | Serverless GPUs, scale to zero |
| **Nebius** | EU-based NVIDIA GPU cloud |
| **Oracle Cloud (OCI)** | Bare-metal RDMA GPU clusters |
| **Vast.ai** | Cheapest GPU marketplace |
| **SSH / On-prem** | Bring your own GPU servers |

On the connect page you'll see:

- The provider's icon, name and tagline, with a **Change** link back to the connect grid.
- A collapsible **How to connect** section with provider-specific setup instructions.
- For every provider except SSH, an amber note: *"Connecting lets the platform spin up GPU billed to your account at this provider."*
- The credential form (below). **CONNECT** checks the connection (the button reads "Verifying connection…") before showing a success screen.

:::note[Free plan]
You can't connect cloud providers on the Free plan. The form is replaced by an **Upgrade** prompt (Standard, Pro, or Max).
:::

### Credentials per provider

| Provider | Fields |
|---|---|
| **AWS** | Access Key ID · Secret Access Key |
| **Azure** | Tenant ID · Subscription ID · Client ID (Application ID) · Client Secret |
| **GCP** | GCP Project ID · Service Account Key (JSON file. If you leave the project ID empty, it's filled in from the key) |
| **RunPod** | API Key · *Include Community Cloud* toggle (adds cheaper, less reliable Community Cloud offers alongside Secure Cloud) |
| **Modal** | Token ID · Token Secret · Environment (defaults to `main`) |
| **Nebius** | Service Account ID · Public Key ID · Private key `.pem` file |
| **Oracle Cloud (OCI)** | User OCID · Tenancy OCID · Fingerprint · Home Region · Private Key (`.pem` file) |
| **Vast.ai** | API Key |
| **SSH / On-prem** | SSH user (default `ubuntu`) · SSH port (default `22`) · Private key (pasted) · Host · optional bastion / proxy jump (hostname, port, user, key) |

The **SSH / On-prem** form lists the host requirements up front: Docker pre-installed, CUDA 13 (driver 580 or newer) and the NVIDIA Container Toolkit on GPU hosts, passwordless sudo, the SSH server running with `AllowTcpForwarding yes`, and a firewall that allows SSH and blocks other external connections. When you connect, it probes each host and reports whether it's reachable and which GPUs it found (e.g. `2× H100 (80GB) · 160GB total`), so you can check before running workloads. Editing a saved fleet (`?fleet_id=`) pre-fills everything except the private key. Leave the key blank to keep the saved one.

## Backend offers — browsing instance types & prices

Once a backend is connected, you can browse its instance types at `/studio/backend-offers?backend=<key>`. The page title reads **"{Provider} — Available Instances"**.

Click **Fetch available instances** to load the offer list, then pick a row. The offer table has these columns:

| Column | Meaning |
|---|---|
| **Instance** | The instance / machine type. |
| **GPU** | `N× <GPU name>` with GPU memory, or `—` for CPU-only. |
| **vCPUs** | vCPU count. |
| **RAM** | System memory. |
| **Region** | Cloud region. |
| **$/hr** | Hourly price, with a green **spot** badge on spot offers. |

A **Spot instances** checkbox limits the list to spot offers, which are cheaper but can be terminated at any time. The offer you pick is shown above the table (GPU, instance, region, price).

**Modal** works differently. Instead of the offer table, it shows a Modal GPU picker where you choose a GPU spec and save it as the backend's default.

## Related

- [Compute](/develop/features/compute/): when to connect a provider vs. use the bundled compute, and what you can launch on connected backends.
- [Training](/develop/features/training/): launching training runs on connected compute.
- [Models](/develop/features/models/): serving fine-tuned models.
