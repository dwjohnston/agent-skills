import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("Create a skill telling agents to prefer const over let in TypeScript"),
  timeoutSeconds: 900,
});
