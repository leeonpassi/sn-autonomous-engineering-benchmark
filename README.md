# Autonomous Engineering Benchmark Live

Compare measured runs of the same engineering task under matched conditions.

**[Download ServiceNow update set](https://github.com/leeonpassi/sn-autonomous-engineering-benchmark/releases/download/live-v1.0.0/x_snc_wf_bench.xml)** · [Installation and workflow guide](live/README.md) · [Source](live/)

Import the XML in a development instance, preview and commit, then open **Autonomous Engineering Benchmark → Live workspace**. The scoped app runs on ServiceNow and saves review outcomes. The earlier project below is separate and is not required for this release.

---

# Autonomous Engineering Benchmark

[![Verify](https://github.com/leeonpassi/sn-autonomous-engineering-benchmark/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-autonomous-engineering-benchmark/actions/workflows/check.yml)

Collect durations and outcomes per method. Use a shared task, runner, warmup policy, phase, Node release and trial numbers. The app checks phase, Node release and trial sets. The operator controls runner and workload equivalence. It reports nearest-rank median and p95 of successful runs only. Any failure or fewer than three runs per method requires review. Avoid extrapolating a tail distribution from three trials.

## Analyze your own evidence

Use Node 24 and pnpm 10.34.6. Start from the repository root. The command line needs no dependencies. Replace [pass.json](lux/pass.json) with a normalized export that follows the same structure. Use pseudonymous identifiers and keep sensitive input outside the repository.

```sh
node lux/cli.mjs lux/pass.json
node --test lux/domain.test.mjs
cd lux
pnpm install --frozen-lockfile --ignore-scripts
pnpm build
pnpm start
```

Open [the local LUX app](http://127.0.0.1:4825). Select **Open JSON file**, then **Run checks**. Review each flagged item at its one-based source position. Correct the source and rerun. **Export report** downloads the decision and findings. Editing input clears stale results. **Load example** provides a separate practice case.

![Example review in the standalone LUX app](lux/preview.png)

### Automation and deployment

Pipe JSON to `node lux/cli.mjs` or pass one file path. Exit 0 means every check passed, 1 means the input could not be processed and 2 means human review. The limit is 1 MiB, with up to 5,000 rows per list. Reports show up to 100 findings per analysis. Percentages count passing rules, so use the decision and failed IDs for gating. A passing result never triggers a write or approval.

### Reproduce the local build baseline

[Three measured Now SDK builds](lux/measurements.json) ran in sequence on one checkout using Node 26.8.1. These are wall-clock timings including npm startup. No Autonomous Engineer trial was captured.

```sh
(cd servicenow && npm ci)
node scripts/collect.mjs > trials.json
node lux/cli.mjs trials.json
```

Run the standalone UI in Docker from the repository root. Keep the loopback binding and port shown.

```sh
docker build -t sn-autonomous-engineering-benchmark-lux lux
docker run --rm --read-only --cap-drop ALL -p 127.0.0.1:4825:4825 sn-autonomous-engineering-benchmark-lux
```

### Architecture and limits

The [LUX page](lux/src/lux/pages/home/page.js) uses ServiceNow AIUXElement and the native alert component. The pinned browser build uses the package's versioned modules, disables remote theme lookup and uses its no-op telemetry module. Recheck those internal paths when upgrading. Installation needs registry access. Runtime needs no instance, model key or remote API. The HTTP server serves static assets only. Review files stay in the browser. Keep exported reports private because method labels and operational metrics may be sensitive.

The browser and CLI share [validation](lux/analyze.mjs), [domain rules](lux/domain.mjs) and the [Build Agent scorecard](lux/score.mjs). A test compares the scoring source with the scoped app. Checks are deterministic. Use human review for meaning, authenticity and final authorization. This local single-user tool has no authentication or durable audit log. For shared hosting, add identity, access control, audit retention and approved data handling first.

## Separate ServiceNow simulation

The original scoped app and root Compose service below exercise policy and approval scenarios. They use a different input contract from the standalone analyzer. Keep simulation records separate from operational evidence.

**Which build method meets the acceptance bar?** A partner compares delivery methods against one specification. A quick delivery cannot compensate for missing tests or unresolved defects. Edit the trial measurements to compare.

**For Engineering lead • Delivery assessment** · [Architecture and operations](OPERATIONS.md) · [Policy](policy.mjs) · [Instance tests](instance_test.py)

## Five-minute partner demo

Open `/x_snc_lp_bench_workbench.do` on an installed instance with the requester role.

1. Start with **Incomplete trial**. The policy reports **INCOMPLETE**. Explain the failed check to the business owner.
2. Choose **Comparable trials** to get **COMPARABLE**. Edit a value to isolate its effect on the score.
3. Select **Save simulation**, then **Verify saved result**. The server independently recomputes the decision. The preview never authorizes a business action.
4. Return to the original example, save it and use **Run AI workflow** as an administrator in a demo instance. This consumes platform capacity. Submission is asynchronous. The integration test verifies both plan completion and the actual tool result.

Correct the failed Build Agent test and defect count, then align the Autonomous Engineer specification with A. Compare the fastest time with the lowest cost. The units are hypothetical and do not represent measured ServiceNow consumption.

Run `node scripts/compare.mjs` for all 32 combinations of the five acceptance checks. It compares Build Agent's scorecard with the local JS evaluator using an independent expected failure mask. Run `node scripts/measure.mjs` after dependency installation for a real wall-clock SDK build duration. These measure different things.

For a fair delivery study, freeze the same specification, test suite, release and instance baseline. Use fresh scoped workspaces for each method. Record human interventions, elapsed minutes, normalized cost and failing test IDs. Repeat at least three times per approach and compare the full distribution before making procurement claims. This repository does not launch Autonomous Engineer jobs.

## Decision rules

All checks must pass. The percentage is descriptive. A single failed rule holds the decision.

| Check | Response to failure |
|---|---|
| Three distinct methods | Include one trial per method. |
| Identical specification | Use the same specification revision. |
| 32 of 32 checks | Resolve every failing acceptance test. |
| No open defects | Close remaining defects and repeat the trial. |
| Complete time and cost | Record positive elapsed minutes and normalized cost units. |

## Input contract

The root object has one rows array. The first field below is a unique row identifier. Additional fields and empty batches fail validation. Compare [initial input](sample.json) and [corrected input](passing.json).

| Key | Meaning | Accepted values |
|---|---|---|
| method | Method | Build Agent, Now SDK, Autonomous Engineer |
| spec | Spec | A, B |
| passed | Tests passed | Integer from 0 to 32 |
| defects | Defects | Integer from 0 to 100 |
| minutes | Minutes | Integer from 0 to 1440 |
| cost | Cost units | Integer from 0 to 100000 |

## Run locally

Use Node 24 and run commands at the repository root.

```sh
node --test test.mjs
node init.mjs
docker compose up --build --wait
node smoke.mjs
docker compose down
```

The container listens on loopback port 8334. The Docker ledger is independent of ServiceNow. Use the [installation and rollback guide](OPERATIONS.md) for the native app.

## Scope

The example numbers are fictional. The SDK timing harness measures a local build only. Do not infer comparative vendor or developer performance from example trials. The API, UI and tests use synthetic data. No customer data, provider credentials or installed application ZIP is checked into the repository. This independent partner example is not an official ServiceNow product.
