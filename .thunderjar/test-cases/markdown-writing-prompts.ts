import { declareTestCase } from "thunderjar";

// Writing a skill, does the agent use do/don't blocks, rationales, good/bad markers and a topic-first name?
// Haiku, Sonnet and Opus 5.5, each in Claude Code and GitHub Copilot CLI.
export default declareTestCase({
  baseImage: ["node20"],
  codeState: ["empty"],
  promptSet: ["markdown-writing-prompts"],
  harnessModel: [
    "claude-code-2.1.311/claude-haiku-5-5",
    "claude-code-2.1.311/claude-sonnet-5-5",
    "claude-code-2.1.311/claude-opus-5-5",
    "copilot-1.0.105/anthropic/claude-haiku-5.5",
    "copilot-1.0.105/anthropic/claude-sonnet-5.5",
    "copilot-1.0.105/anthropic/claude-opus-5.5",
  ],
  task: "markdown-writing-prompts",
  initialPrompt: ["plain"],
  iterations: 1,
});
