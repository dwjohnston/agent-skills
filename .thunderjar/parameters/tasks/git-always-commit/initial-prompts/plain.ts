import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("Add a function that multiplies two numbers to math.ts"),
  timeoutSeconds: 900,
});
