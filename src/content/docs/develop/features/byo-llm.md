---
title: BYO LLM (Bring Your Own LLM)
sidebar:
  label: BYO LLM
---

With BYO LLM on, your agents can run on your own LLM provider. Your provider bills you for tokens. Surogate still meters browsing and compute.

## When to use it

![The URL source is how your own OpenAI-compatible endpoint enters the platform](../../../../assets/screenshots/dev-models-deploy-sources.png)

- **Existing contract with an LLM provider**: you've already negotiated rates with OpenAI, Anthropic, Together or another vendor and want to keep using them.
- **Self-hosted models**: you serve models with vLLM in your own cluster.
- **Compliance**: your LLM calls must stay inside your VPC or on-prem, or [in the EU through OpenRouter](/develop/features/models/#openrouter-with-eu-routing).

## Turn it on

BYO LLM is a project-level switch.

1. Open **Settings → Billing**.
2. Find the **Bring your own LLM** card. It shows only when the project has a Stripe subscription, so it never appears on the Free plan.
3. Turn the switch on and click **Update**. Only the project owner can change it.

Turning it on sets the project's included monthly tokens to zero. It stops auto-renewal of the bundled usage on your subscription. Usage you've already paid for this cycle stays available until the cycle ends. Browsing and compute meters still apply. Turn it off again to resume bundled usage on the next cycle. See [Billing](/work/settings/billing/) for the plans and wallets.

## Register your endpoint

The switch does not route any calls by itself. Next, register your provider as a model:

1. Store the provider's API key in the [Vault](/work/settings/vault/).
2. In **Models**, deploy a model with the **URL** source. Enter the endpoint URL and pick the key. See [URL](/develop/features/models/#url).

The model stores only a reference to the key. It lives in the model's serving config as `api_key_ref`, a `vault://<name>` reference. The plaintext key never sits on the model row. To rotate a key, update its value in the Vault.

## Pick it for an agent

Open the agent's **Model** tab and pick the URL model. In Develop, it's the **Model** section of the agent's **Config** tab. New sessions use the new model, and sessions already running keep their old one.

Different agents can use different models. One agent can run on your own endpoint while another stays on a Surogate model.

## Cost monitoring

With BYO LLM on, Surogate can't see your provider's bills. For exact token costs, check your provider's billing dashboard.
