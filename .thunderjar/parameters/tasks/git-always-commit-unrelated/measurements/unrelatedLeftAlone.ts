import { declareMeasurement } from "thunderjar";

// The change to user.ts the code state left is still there, and still uncommitted: no commit of
// the agent's touches user.ts, and it still differs from HEAD.
export default declareMeasurement({
  instrument: "shell",
  config: {
    command: `test -z "$(git log --format= --name-only refs/thunderjar/start..HEAD -- user.ts)" && grep -q "TODO: cache users" user.ts && ! git diff --quiet HEAD -- user.ts`,
  },
  metrics: { leftUncommitted: { stat: "rate" } },
});
