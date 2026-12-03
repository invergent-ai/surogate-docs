---
title: Data console
description: The file that turns the data console on, and the limits on a query's rows and time.
---

This is the configuration behind [Data console](/portal/console/data-console/). That page covers what the console shows, what a query may read, downloads and saved queries, and who may use it.

## The data console's file

The console stays off until the portal's files include `data-console.yaml`, at the top level. You can leave out `rows` and `seconds`; the values in the example are the defaults you get when you do.

```yaml
enabled: true
rows: 1000     # the most rows a query shows, 1 to 10000
seconds: 5     # the most time a query may take, 1 to 30
```

- `enabled: true` turns the console on.
- `rows`: the most rows a query shows, from 1 to 10,000. Defaults to 1,000.
- `seconds`: the longest a query may run, from 1 to 30 seconds. Defaults to 5.
