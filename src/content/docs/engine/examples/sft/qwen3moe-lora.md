---
title: "Qwen3 MoE QLoRA"
lastUpdated: 2026-12-03
editUrl: "https://github.com/invergent-ai/surogate/edit/main/docs/examples/sft/qwen3moe-lora.md"
sidebar:
  order: 83
---
```bash
surogate sft examples/sft/qwen3moe/qwen3moe-lora-qbnb.yaml
```

The [maintained config](https://github.com/invergent-ai/surogate/blob/main/examples/sft/qwen3moe/qwen3moe-lora-qbnb.yaml) fits
Qwen3-30B-A3B on one GPU with NF4 base quantization, BF16 adapters, expert offload and
selective expert dequantization (see [QLoRA Settings](/engine/reference/config/#qlora-settings)). The [MoE and multi-GPU examples](/engine/examples/recipes/training/#multiple-gpus-and-large-models)
also cover expert parallelism, balancing, router losses and chunked sequences.

Next: the [MoE guide](/engine/guides/moe/) explains how expert models train and how to spread experts across GPUs.
