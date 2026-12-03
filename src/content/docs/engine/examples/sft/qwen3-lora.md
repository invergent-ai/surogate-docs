---
title: "Qwen3 LoRA"
lastUpdated: 2026-12-03
editUrl: "https://github.com/invergent-ai/surogate/edit/main/docs/examples/sft/qwen3-lora.md"
sidebar:
  order: 81
---
```bash
surogate sft examples/sft/qwen3/qwen3-lora-bf16.yaml
```

The [maintained config](https://github.com/invergent-ai/surogate/blob/main/examples/sft/qwen3/qwen3-lora-bf16.yaml) trains a
rank-16 LoRA adapter with BF16 compute on Romanian math instructions.
[Configuration](/engine/guides/configuration/) walks through this file key by key.
The [training examples](/engine/examples/recipes/training/) cover full fine-tuning,
adapter continuation, checkpoint resume, multi-GPU execution and monitoring.

Next: [Qwen3 QLoRA](/engine/examples/sft/qwen3-qlora/) trains the same model with a quantized base to save memory.
