import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluate, maxBytes } from "./analyze.mjs";
import { example, analyze } from "./domain.mjs";
const file = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
const good = () => JSON.parse(file("pass.json"));
test("Build Agent policy source matches scoped version", () => {
  assert.ok(
    file("score.mjs").includes(
      file("../servicenow/src/server/scorecard.server.js").trim(),
    ),
  );
});
test("example needs review and independent fixture passes", () => {
  assert.ok(analyze(example).failedIds.length);
  assert.equal(analyze(good()).percent, 100);
});
test("reject malformed or oversized evidence", () => {
  for (const input of ["{", "{}", "null", " ".repeat(maxBytes + 1)])
    assert.throws(() => evaluate(input));
});
test("reject duplicate trials and flag unpaired groups", () => {
  const x = good();
  x.runs.push({ ...x.runs[0] });
  assert.throws(() => analyze(x));
  x.runs.at(-1).method = "Other";
  assert.deepEqual(analyze(x).failedIds, ["comparable", "sample"]);
  assert.equal(
    analyze(JSON.parse(file("measurements.json"))).metrics["Now SDK · passed"],
    "3/3",
  );
});
