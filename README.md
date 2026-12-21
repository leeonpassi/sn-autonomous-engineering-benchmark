# Autonomous Engineering Benchmark

[![Verify](https://github.com/leeonpassi/sn-autonomous-engineering-benchmark/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-autonomous-engineering-benchmark/actions/workflows/check.yml)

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
