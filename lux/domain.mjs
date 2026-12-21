import {
  list,
  label,
  number,
  percentile,
  report,
  requireValue,
} from "./core.mjs";
export const title = "Autonomous Engineering Benchmark",
  port = 4825;
export const purpose =
  "Measure build reliability and tail latency across repeated engineering trials.";
export const guide =
  "Use the same phase, Node version and trial numbers for each method. Collect at least three distinct runs per method.";
export const example = {
  runs: [1, 2, 3].map((trial) => ({
    trial,
    method: "SDK",
    phase: "build",
    node: "v24",
    seconds: trial + 2,
    passed: trial !== 2,
  })),
};
export function analyze({ runs }) {
  const groups = new Map(),
    issues = [],
    metrics = {};
  const checks = { comparable: true, sample: true, success: true };
  for (const r of list(runs, "runs")) {
    const method = label(r.method, "method"),
      group = groups.get(method) || new Map();
    requireValue(
      Number.isSafeInteger(r.trial) && r.trial > 0 && !group.has(r.trial),
      "unique positive trial number per method",
    );
    requireValue(
      number(r.seconds, "seconds") > 0 && typeof r.passed === "boolean",
      "duration and boolean outcome",
    );
    if (
      label(r.phase, "phase") !== runs[0].phase ||
      label(r.node, "node") !== runs[0].node
    )
      checks.comparable = false;
    group.set(r.trial, r);
    groups.set(method, group);
  }
  requireValue(groups.size <= 12, "maximum of 12 methods");
  const first = groups.values().next().value;
  for (const [name, group] of groups) {
    if (
      group.size !== first.size ||
      [...group.keys()].some((t) => !first.has(t))
    )
      checks.comparable = false;
    const passed = [...group.values()]
      .filter((r) => r.passed)
      .map((r) => r.seconds);
    if (group.size < 3) {
      checks.sample = false;
      issues.push(name + " · Collect at least three trials");
    }
    if (passed.length !== group.size) {
      checks.success = false;
      issues.push(name + " · Investigate failed builds");
    }
    metrics[name + " · passed"] = passed.length + "/" + group.size;
    metrics[name + " · median s"] = percentile(passed, 0.5);
    metrics[name + " · p95 s"] = percentile(passed, 0.95);
  }
  if (!checks.comparable)
    issues.push("Align phase, runtime and trial sets before comparison");
  return report(metrics, checks, issues);
}
