---
title: "Qwen3 LoRA"
editUrl: "https://github.com/invergent-ai/surogate/edit/main/docs/examples/sft/qwen3-lora.md"
sidebar:
  order: 33
---
```bash
surogate sft examples/sft/qwen3/qwen3-lora-bf16.yaml
```

The [maintained config](https://github.com/invergent-ai/surogate/blob/main/examples/sft/qwen3/qwen3-lora-bf16.yaml) trains a
rank-16 BF16-compute LoRA adapter on Romanian math instructions. See the
[training examples](https://github.com/invergent-ai/surogate/blob/main/examples/training/README.md) for full fine-tuning,
adapter continuation, checkpoint resume, multi-GPU execution and monitoring.
