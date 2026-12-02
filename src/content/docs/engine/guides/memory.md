---
title: "Memory"
editUrl: "https://github.com/invergent-ai/surogate/edit/main/docs/guides/memory.md"
sidebar:
  order: 12
---
This guide collects the main knobs that affect GPU memory use.

## First-line levers

- Reduce `sequence_len`
- Reduce `per_device_train_batch_size`
- Increase `gradient_accumulation_steps` (amortizes optimizer step)

## Framework knobs

- Recomputation (`recompute`)
- Chunking (`lmhead_chunks`, `attn_bwd_chunks`)
- [Tiled MLP for long context](/engine/guides/long-context/) (`long_context`)
- Offloading (`offload_*`)
- Quantization / QLoRA (`qlora_*`)

## See also

- [Offloading](/engine/guides/offloading/)
- [Debugging](/engine/guides/debugging/)
- [Config reference](/engine/reference/config/)
- [Back to docs index](https://github.com/invergent-ai/surogate/blob/main/docs/index.mdx)
