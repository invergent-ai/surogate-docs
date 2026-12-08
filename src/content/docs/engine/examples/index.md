---
title: "Examples"
lastUpdated: 2026-12-03
editUrl: "https://github.com/invergent-ai/surogate/edit/main/docs/examples/index.md"
---
Every feature in Surogate has an example you can run as it is, then copy and change. This page sorts them by what you want to do. Install Surogate first (see [Installation](/engine/getting-started/installation/)), then run the commands from the root of a clone of the [repository](https://github.com/invergent-ai/surogate).

<!-- facts -->
- **79** ready-to-run configs in the repository
- **13** model families with fine-tuning recipes
- **6** RL kits, each with its score before and after
- **1** command and a YAML file to run most of them

The examples use short runs and small bundled datasets, to show a workflow in minutes. They are not quality or hardware-capacity guarantees.

## Start here

Three first runs, one per training method, each on one GPU. The first two finish in minutes; the RL run takes about an hour. Each has a page that explains what happens.

<!-- steps -->

### Fine-tune a model

Teach Qwen3 0.6B a task from examples, with LoRA. [Fine-tuning, from zero](/engine/learn/fine-tuning/) explains it.

```bash
surogate sft examples/sft/qwen3/qwen3-lora-bf16.yaml
```

### Teach a preference

Make it prefer corrected grammar, from chosen and rejected pairs. [Preference training, from zero](/engine/learn/preference-training/) explains it.

```bash
surogate dpo examples/dpo/qwen3.yaml
```

### Train with a reward

Let a 0.8B model learn the countdown puzzle by trial and error. [Reinforcement learning, from zero](/engine/learn/reinforcement-learning/) explains it.

```bash
CUDA_VISIBLE_DEVICES=0 surogate grpo-colocate \
  --train examples/kits/countdown/train.yaml \
  --infer examples/kits/countdown/infer.yaml \
  --orch  examples/kits/countdown/orch.yaml
```

It runs 80 steps in about 67 minutes on one L40S.

<!-- /steps -->

## By what you want to do

<!-- cards -->
- [Fine-tune a model family](/engine/examples/recipes/#model-and-precision-recipes): LoRA, QLoRA and FP8/FP4 configs for 13 families, from Qwen3 to GPT-OSS.
- [Train with full control](/engine/examples/recipes/training/): full fine-tuning, adapters, several GPUs, memory and monitoring.
- [Pretrain](/engine/examples/recipes/pt/): from random weights, or continue training a model on raw text.
- [Bring your own data](/engine/examples/recipes/datasets/): local files, column mapping, mixing and validation sets.
- [Teach a preference](/engine/examples/recipes/dpo/): DPO from chosen and rejected pairs.
- [Distill a bigger model](/engine/examples/recipes/distillation/): capture a teacher, and swap tokenizers.
- [Run GRPO](/engine/examples/recipes/grpo/): split or colocated runs, evaluation and checkpoints.
- [Judge rewards and on-policy distillation](/engine/examples/recipes/ruler/): score answers with an LLM judge (RULER), or learn turn by turn from a teacher ([TurnOPD](/engine/examples/recipes/turnopd/)).
- [Serve the result](/engine/examples/recipes/serve/): HTTP APIs, media, adapters, placement, caching and speculative decoding.

## RL kits: one model, one job, one GPU

Each kit trains a small model on one task in an hour or less, and reports its score on held-out data before and after. They are the best place to see what RL can do, and to copy a working setup.

<!-- bars -->
| Kit | What the model learns | Before | After |
|---|---|---|---|
| countdown | reach a number with arithmetic | 1.0 | 69.5 |
| phone | phone requests to function calls | 74.2 | 85.3 |
| guard | spot safety-policy violations | 54.4 | 78.1 |
| extract | fill JSON from documents | 67.6 | 87.8 |
| mcp | answer by calling MCP tools | 48.4 | 81.5 |
| research | multi-hop search over documents | 26.0 | 63.6 |

[All six kits](/engine/examples/kits/) have their data, configs, and the trained model to download. [Models](/engine/getting-started/models/) lists those models.

## Guided examples

<!-- cards -->
- [Qwen3 with LoRA](/engine/examples/sft/qwen3-lora/): the fine-tuning example, explained line by line.
- [Qwen3 with QLoRA](/engine/examples/sft/qwen3-qlora/): the same run on a quantized base.
- [Qwen3 MoE with QLoRA](/engine/examples/sft/qwen3moe-lora/): a mixture-of-experts model on one GPU.
- [Pretrain Qwen3](/engine/examples/pt/qwen3/): a small model from random weights.
- [GRPO](/engine/examples/grpo/grpo/): the three parts of an RL run, started together.

## From an example to your own run

Most of the time you change three lines: `model` to the base you want, `datasets` to your data, and `output_dir`. [Configuration](/engine/guides/configuration/) explains every part of an example config, and the [feature map](/engine/examples/recipes/#feature-map) finds the example for any other feature.
