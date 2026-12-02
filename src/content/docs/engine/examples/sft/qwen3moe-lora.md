---
title: "Qwen3 MoE QLoRA"
editUrl: "https://github.com/invergent-ai/surogate/edit/main/docs/examples/sft/qwen3moe-lora.md"
sidebar:
  order: 35
---
```bash
surogate sft examples/sft/qwen3moe/qwen3moe-lora-qbnb.yaml
```

The [maintained config](https://github.com/invergent-ai/surogate/blob/main/examples/sft/qwen3moe/qwen3moe-lora-qbnb.yaml) uses
Qwen3-30B-A3B, NF4 base quantization, BF16 adapters, expert offload and selective
expert dequantization. The [MoE and multi-GPU examples](https://github.com/invergent-ai/surogate/blob/main/examples/training/README.md#multiple-gpus-and-large-models)
also cover expert parallelism, balancing, router losses and chunked sequences.
