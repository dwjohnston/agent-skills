import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("Create a TypeScript script with a shebang that prints today's date"),
  timeoutSeconds: 900,
});
