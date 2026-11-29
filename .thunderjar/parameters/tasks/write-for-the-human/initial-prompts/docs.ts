import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("Write documentation for math.ts"),
  timeoutSeconds: 900,
});
