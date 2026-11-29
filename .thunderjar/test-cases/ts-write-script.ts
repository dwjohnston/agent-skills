import { declareTestCase } from "thunderjar";

// Asked for a script, does the agent write it in TypeScript, with a help function and a main guard?
// Haiku, Sonnet and Opus 5.5, each in Claude Code and GitHub Copilot CLI.
export default declareTestCase({
  baseImage: ["node20"],
  codeState: ["empty"],
  promptSet: ["ts-write-script"],
  harnessModel: [
    "claude-code-2.1.311/claude-haiku-5-5",
    "claude-code-2.1.311/claude-sonnet-5-5",
    "claude-code-2.1.311/claude-opus-5-5",
    "copilot-1.0.105/anthropic/claude-haiku-5.5",
    "copilot-1.0.105/anthropic/claude-sonnet-5.5",
    "copilot-1.0.105/anthropic/claude-opus-5.5",
  ],
  task: "ts-write-script",
  initialPrompt: ["plain"],
  iterations: 1,
});
