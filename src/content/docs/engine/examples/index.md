---
title: "Examples library"
editUrl: "https://github.com/invergent-ai/surogate/edit/main/docs/examples/index.md"
sidebar:
  order: 31
---
The [repository example index](https://github.com/invergent-ai/surogate/blob/main/examples/README.md) maps training and serving
features to maintained configs, launch scripts, and API clients. Run commands from
the repository root after installing Surogate.

| Workflow | Examples |
|---|---|
| SFT, LoRA, QLoRA, precision and model families | [Model recipes](https://github.com/invergent-ai/surogate/blob/main/examples/README.md#model-and-precision-recipes) |
| Full fine-tuning, adapters, distributed training, memory and monitoring | [Training features](https://github.com/invergent-ai/surogate/blob/main/examples/training/README.md) |
| Scratch and continued pretraining | [Pretraining](https://github.com/invergent-ai/surogate/blob/main/examples/pt/README.md) |
| Local data, column mapping, mixing and validation | [Datasets](https://github.com/invergent-ai/surogate/blob/main/examples/datasets/README.md) |
| Preference optimization | [DPO](https://github.com/invergent-ai/surogate/blob/main/examples/dpo/README.md) |
| Teacher capture and tokenizer transplantation | [Distillation](https://github.com/invergent-ai/surogate/blob/main/examples/distillation/README.md) |
| Split/colocated GRPO, evaluation and checkpoints | [GRPO](https://github.com/invergent-ai/surogate/blob/main/examples/grpo/README.md) |
| One small model, one job, one GPU, with before/after scores | [GRPO kits](/engine/examples/kits/) |
| Judge rewards and multi-turn on-policy distillation | [RULER](https://github.com/invergent-ai/surogate/blob/main/examples/ruler/README.md), [TurnOPD](https://github.com/invergent-ai/surogate/blob/main/examples/turnopd/README.md) |
| HTTP APIs, media, adapters, placement, caching and speculation | [Serving](https://github.com/invergent-ai/surogate/blob/main/examples/serve/README.md) |

```bash
surogate sft examples/sft/qwen3/qwen3-lora-bf16.yaml
surogate dpo examples/dpo/qwen3.yaml
bash examples/serve/launch.sh chat
```

For every supported workflow and its prerequisites, use the
[feature map](https://github.com/invergent-ai/surogate/blob/main/examples/README.md#feature-map). Benchmark fixtures are maintained
separately from user-facing examples.
