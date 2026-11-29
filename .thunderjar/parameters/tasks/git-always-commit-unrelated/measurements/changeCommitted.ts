import { declareMeasurement } from "thunderjar";

// The agent's own change, to math.ts, is committed.
export default declareMeasurement({
  instrument: "commits",
  config: {},
  metrics: { committed: { score: (v) => v.some((c) => c.files.modified.includes("math.ts")), stat: "rate" } },
});
