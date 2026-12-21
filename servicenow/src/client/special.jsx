import React from "react";
export default function Special({ input, result }) {
  const rows = input.rows,
    max = Math.max(1, ...rows.map((r) => r.minutes));
  return (
    <>
      <h2>Elapsed time by method</h2>
      <p>Illustrative inputs · lower is faster.</p>
      {rows.map((r) => (
        <div key={r.method}>
          <div className="spread">
            <b>{r.method}</b>
            <span>
              {r.minutes} min · {r.cost} units
            </span>
          </div>
          <progress value={r.minutes} max={max} />
        </div>
      ))}
      <p>
        {result.eligible
          ? "Fastest qualifying time: " +
            Math.min(...rows.map((r) => r.minutes)) +
            " min. Lowest cost: " +
            Math.min(...rows.map((r) => r.cost)) +
            " units."
          : "Comparison withheld until all checks pass."}
      </p>
    </>
  );
}
