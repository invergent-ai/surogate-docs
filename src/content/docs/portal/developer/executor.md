---
title: The executor
description: The container that runs jobs' scripts and programs, how an installation sets it up, and the runScript, runExecutable and runJs actions as the site's configuration writes them.
---

This page is for the people who install the portal and the developers who write jobs. For what these actions do for a site's administrators, see [Automation jobs](/portal/sites/jobs/#scripts-and-programs).

## What the installation provides

Scripts and programs never run on the portal's server. They run in the **executor**, a separate container. It is built from `deploy/executor` in the portal's repository and installed with the `surogate-portal-executor` chart. The executor:

- has no network. Its pod's policy lets nothing out and lets in only the portal's pods. At startup it tries to reach public addresses and the cloud's metadata address, and **refuses to start** if it can reach any of them. (Set `EXECUTOR_ALLOW_NETWORK=1` only on a machine you're testing on.) A network policy does nothing unless the cluster's network plugin enforces it, so make sure yours does;
- starts each run as **a user of its own**, from a range of ids set aside for it (`runUidBase`, 41000 to 41003 by default, one id for each of its four places). Runs can't read each other's files, the executor's memory or its secret, and nobody else can read their directories. When a run ends, every process that user started, in any group or session, is stopped and whatever it left in `/tmp` is removed before the place is used again. The system counts processes per user across the whole node, so pick a range that nothing else on the nodes uses, and a different range for each executor that shares a node;
- runs as root in its container, with only the capabilities it needs for this (`SETUID`, `SETGID`, `KILL`, `CHOWN`, `DAC_OVERRIDE`), no new privileges, a read-only file system and a scratch volume. A cluster that admits only the restricted pod security level won't run it: give it the baseline level, in a namespace of its own. It refuses to start if it can't start a run as another user;
- reads the token the portal signs with from a file (`/run/executor/token`, mounted from the secret, and readable by no run), never from an environment variable;
- holds the interpreters (Python 3 and Bash in the stock image) and the programs the image is built with (the stock image has `ogr2ogr` and `pdftotext`). To add a program, install it in the image and name it in the `RUN bun build-manifest.ts` step of the Dockerfile. That step writes `/etc/portal-executor/manifest.json` with each program's id, description and the SHA-256 of its file.

The portal finds the executor through two settings in the portal's chart:

```yaml
executor:
  url: http://portal-executor:8090
  tokenSecret:
    secretName: portal-executor      # a secret with a token of at least 32 characters
    key: token
```

Use the same secret as the executor chart's `tokenSecret`. White space around the token is trimmed, so a line break at the end of the secret's value does no harm.

The portal sends it as a bearer token over plain HTTP. Keep the executor inside the cluster, behind its network policy, and never on a public address. If you don't trust the traffic between pods, put a mesh or TLS in front of it. Without `executor.url`, the portal reports that it has no executor, and the actions are listed but can't be chosen.

The pod gets enough memory for all its places at once: 4 runs of at most 1024 MB each, plus its own room, 5 Gi in all. If you change the runs' memory, change `resources` to match.

Each run gets a directory made for it and removed afterwards, an empty environment, `in/` for the files it reads and `out/` for what it makes. Its user has a limit on processes, its process group is killed as a whole when its time is up, and its memory is watched.

The executor reads what a run made only once nothing of the run is still running, and it takes only plain files that no other name points to. A link fails the run, whatever it points at.

At most 4 runs happen at once in all, and at most 2 for one tenant, so another tenant always finds a place. The executor tells tenants apart by what the portal sends with each run. Before a program runs, the executor checks that its file's SHA-256 matches the one the manifest declares. If it doesn't, the run fails with `changed`.

A tenant's administrators decide two things in the console, under **Jobs**, **Executor**: which programs jobs may run, and whether jobs may run scripts at all (**Scripts are allowed in jobs**, off at first). A script can run any program in the image, so the list of allowed programs only limits `runExecutable`.

## The actions

```yaml
- type: runScript
  language: python3                 # an interpreter the executor declares
  script: |
    import json, sys
    print(json.dumps({"n": len(json.load(sys.stdin)["items"])}))
  args: ["'--month'", "string(trigger.at)"]   # each an expression, one argument
  input: '{"items": vars.items}'              # written as JSON on the standard input
  inputFolder: documente
  inputNames: "['a.csv']"                     # found under in/
  outputFolder: documente                     # what is written under out/ is saved here
  timeoutSec: 30                              # 1 to 170
  # what it writes under out/: 20 files, 10 MB each and 50 MB together
  memoryMb: 256                               # 64 to 1024
  outputJson: true
  into: r                                     # {exitCode, stdout, stderr, files, durationMs}

- type: runExecutable
  executable: ogr2ogr                         # one an administrator allowed
  args: ["'-f'", "'GeoJSON'", "'out/x.json'", "'in/x.shp'"]

- type: runJs
  code: "return input.linii.reduce((s, l) => s + l.kg, 0);"
  input: { linii: form.linii }
  timeoutMs: 1000                             # 100 to 5000
  into: total
```

`runScript` and `runExecutable` work in jobs only, and `runScript` fails with `missing` until an administrator allows scripts. `runJs` runs anywhere an action list does. Its places are shared among tenants, with at most 2 of the 4 for one tenant. In a form or an endpoint that anyone can send, it gets one second at most and one place at a time. Only administrators can change any of the three.

The executor answers `GET /info` and `POST /run`, with `Authorization: Bearer <token>`. A run request is multipart: a JSON `spec` plus the input files. The answer is a JSON `result` plus the files the run made.
