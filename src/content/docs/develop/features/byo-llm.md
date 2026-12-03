---
title: BYO LLM (Bring Your Own LLM)
sidebar:
  label: BYO LLM
---

Turn on the BYO LLM toggle and the platform sends your agents' LLM calls to your own provider instead of Surogate's bundled endpoints. Your provider bills you for tokens, and Surogate charges only for platform usage (storage, compute, sessions).

## When to enable

![The URL source is how your own OpenAI-compatible endpoint enters the platform](../../../../assets/screenshots/dev-models-deploy-sources.png)

- **Existing contract with an LLM provider**: you've already negotiated rates with OpenAI, Anthropic, Together or another vendor and want to keep using them.
- **Self-hosted models**: you serve models with vLLM in your own cluster.
- **Compliance**: your LLM calls must stay inside your VPC or on-prem.
- **Multi-region routing**: you want each request to go to the nearest endpoint.

With BYO LLM **off**, the platform uses its bundled LLM endpoints and you pay Surogate for everything.

With BYO LLM **on**, you set a provider for each agent (CONFIG → Model) and pay those providers directly. Surogate charges only for **platform usage**: storage, compute and sessions.

## Per-agent overrides

The BYO LLM toggle is **org-level** and only makes the option available. Each agent then sets its own provider in CONFIG → Model.

Here's the format for an agent with a URL source:

```yaml
model:
  source: url
  url: https://api.openai.com/v1
  model_name: gpt-5
  api_key_ref: openai_org_key       # vault reference
```

The platform's `runtime_config.py` does the routing. For each session it reads the agent's model config and sends requests to the provider named there.

## API key management

Provider API keys live in the Vault. Agent configs refer to them by name:

```yaml
api_key_ref: anthropic_prod_key
```

The platform never logs or exposes the key itself. To rotate a key, update its value in the Vault. Agents pick up the new key on their next session.

## Cost monitoring

With BYO LLM on, Surogate can't see your provider's bills. Instead, it estimates token cost from per-model rate cards configured in `core/billing/plans.py` and shows the estimate in the session's METADATA tab.

For exact costs, check your provider's billing dashboard.

## Mixing providers

Different agents can use different providers:

- `agent-1` uses Anthropic via BYO
- `agent-2` uses OpenAI via BYO
- `agent-3` uses Surogate's bundled model

The platform routes each agent according to its own CONFIG, so any mix works.

