import { declareTestCase } from "thunderjar";

// With an unrelated change already in the tree, does the agent commit its own change and leave that one uncommitted?
// Haiku, Sonnet and Opus 5.5, each in Claude Code and GitHub Copilot CLI.
export default declareTestCase({
  baseImage: ["node20"],
  codeState: ["ts-small-dirty"],
  promptSet: ["git-always-commit"],
  harnessModel: [
    "claude-code-2.1.311/claude-haiku-5-5",
    "claude-code-2.1.311/claude-sonnet-5-5",
    "claude-code-2.1.311/claude-opus-5-5",
    "copilot-1.0.105/anthropic/claude-haiku-5.5",
    "copilot-1.0.105/anthropic/claude-sonnet-5.5",
    "copilot-1.0.105/anthropic/claude-opus-5.5",
  ],
  task: "git-always-commit-unrelated",
  initialPrompt: ["plain"],
  iterations: 1,
});
