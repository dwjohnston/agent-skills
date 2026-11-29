import { declareInitialPrompt, writePrompt } from "thunderjar";

export default declareInitialPrompt({
  applyParameter: () => writePrompt("Write a script that counts the lines in every markdown file in a folder"),
  timeoutSeconds: 900,
});
