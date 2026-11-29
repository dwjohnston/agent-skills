import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("Write a README explaining our release process: open a PR, CI runs, a preview is published, then it's merged and released"),
  timeoutSeconds: 900,
});
