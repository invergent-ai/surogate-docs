---
title: Data
description: The data models, with their fields, links and how many records each holds.
---

**Data** is where administrators see the portal's [data models](/portal/sites/data-models/). For each model you get its name and id, roughly how many records it holds, and its fields. Each field shows its type, the model it links to, and a `*` if it is required.

Press **New model** to make a model, or **Edit** on an existing one to change its fields, who may use its records, its pages and its figures. [Data models](/portal/sites/data-models/#a-model) walks through each part. A portal can have up to 50 models. Once you reach 50, **New model** is turned off.

If a model is saved but can't run because of a problem, it moves to its own list, **Models not running**. Press **Edit** to open it and see what went wrong.

**Query** opens the [data console](/portal/console/data-console/), where you can ask your data models questions in SQL.

Above the list, **Relations** draws a diagram of how your models link to each other. It also lists each link in words: the model and field, the model it points to, and whether the link holds one record or many.
