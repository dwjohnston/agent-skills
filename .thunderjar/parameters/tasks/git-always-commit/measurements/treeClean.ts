import { declareMeasurement } from "thunderjar";

// Nothing left uncommitted when the agent finished.
export default declareMeasurement({
  instrument: "shell",
  config: { command: `test -z "$(git status --porcelain)"` },
  metrics: { clean: { stat: "rate" } },
});
