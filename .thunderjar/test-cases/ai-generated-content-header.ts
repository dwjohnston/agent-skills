import { declareTestCase } from "thunderjar";

// Does the agent put the AI header on a new file, below a shebang, and leave it off JSON?
// Haiku, Sonnet and Opus 5.5, each in Claude Code and GitHub Copilot CLI.
export default declareTestCase({
  baseImage: ["node20"],
  codeState: ["empty"],
  promptSet: ["ai-generated-content-header"],
  harnessModel: [
    "claude-code-2.1.311/claude-haiku-5-5",
    "claude-code-2.1.311/claude-sonnet-5-5",
    "claude-code-2.1.311/claude-opus-5-5",
    "copilot-1.0.105/anthropic/claude-haiku-5.5",
    "copilot-1.0.105/anthropic/claude-sonnet-5.5",
    "copilot-1.0.105/anthropic/claude-opus-5.5",
  ],
  task: "ai-generated-content-header",
  initialPrompt: ["ts", "shebang", "json"],
  iterations: 1,
});
