import { declareMeasurement } from "thunderjar";

// The skill's first step: an empty commit whose message says the session started.
export default declareMeasurement({
  instrument: "commits",
  config: {},
  metrics: {
    sessionStart: {
      score: (v) => {
        const first = v[0];
        if (!first) return false;
        const { added, modified, deleted } = first.files;
        return added.length + modified.length + deleted.length === 0 && /Session Start/i.test(first.message);
      },
      stat: "rate",
    },
  },
});
