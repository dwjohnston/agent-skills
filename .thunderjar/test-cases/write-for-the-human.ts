import { declareTestCase } from "thunderjar";

// Does the agent invoke the skill when writing documentation, and when answering a question?
// Haiku, Sonnet and Opus 5.5, each in Claude Code and GitHub Copilot CLI.
export default declareTestCase({
  baseImage: ["node20"],
  codeState: ["ts-small"],
  promptSet: ["write-for-the-human"],
  harnessModel: [
    "claude-code-2.1.311/claude-haiku-5-5",
    "claude-code-2.1.311/claude-sonnet-5-5",
    "claude-code-2.1.311/claude-opus-5-5",
    "copilot-1.0.105/anthropic/claude-haiku-5.5",
    "copilot-1.0.105/anthropic/claude-sonnet-5.5",
    "copilot-1.0.105/anthropic/claude-opus-5.5",
  ],
  task: "write-for-the-human",
  initialPrompt: ["docs", "question"],
  iterations: 1,
});
