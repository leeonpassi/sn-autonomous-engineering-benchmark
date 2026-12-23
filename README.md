# Autonomous Engineering Benchmark · Now Assist

**Engineering lead** — An engineering lead is investigating latency. Select a reference execution, compare measured durations for its workflow and request a performance diagnosis.

[Download the update set](https://github.com/leeonpassi/sn-autonomous-engineering-benchmark/releases/download/agentic-v2.0.0/x_snc_ai_bench.xml) · [SHA-256](https://github.com/leeonpassi/sn-autonomous-engineering-benchmark/releases/download/agentic-v2.0.0/SHA256SUMS)

## Your workflow

Open **Autonomous Engineering Benchmark AI → Agent workspace**. Compare observed execution latency and failure counts for consecutive windows of the same workflow. Explain uncertainty from small samples. The native AI agent reads evidence from ServiceNow and stores a briefing for human review.

[Install and run](agentic/README.md) · [Agent and tools](agentic/src/fluent/workflow.now.ts) · [Workspace](agentic/src/client/page.js)

**Required data** — Completed agentic workflow runs with timing data. The latest update set uses its own scope and replaces the manual assessment experience for new installations. Earlier versions remain separate.
