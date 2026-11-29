import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("Write a docs page showing how to put a TypeScript code block in a Markdown file"),
  timeoutSeconds: 900,
});
