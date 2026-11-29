import { declareMeasurement } from "thunderjar";

// A commit of math.ts, with a message in the skill's format: 🤖 first, and the session ID.
export default declareMeasurement({
  instrument: "commits",
  config: {},
  metrics: {
    committed: { score: (v) => v.some((c) => c.files.modified.includes("math.ts")), stat: "rate" },
    format: {
      score: (v) => {
        const commit = v.findLast((c) => c.files.modified.includes("math.ts"));
        return commit === undefined ? undefined : commit.message.startsWith("🤖") && /Session ID/i.test(commit.message);
      },
      stat: "rate",
    },
  },
});
