import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("Create greet.ts exporting a function that greets a user by name"),
  timeoutSeconds: 900,
});
