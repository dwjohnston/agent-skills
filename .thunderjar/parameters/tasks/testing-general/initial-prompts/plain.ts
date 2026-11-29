import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("Write tests for getUser"),
  timeoutSeconds: 900,
});
