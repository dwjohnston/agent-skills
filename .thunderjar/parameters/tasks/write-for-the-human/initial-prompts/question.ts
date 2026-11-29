import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("How does the code in this repo work?"),
  timeoutSeconds: 900,
});
