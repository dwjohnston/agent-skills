import { copilot, OPENROUTER } from "thunderjar";

// GitHub Copilot CLI in BYOK mode on OpenRouter: it needs OPENROUTER_API_KEY, not a GitHub token.
// Models are OpenRouter's model IDs. A test case may name any model declared here, after the
// folder, e.g. "copilot-1.0.105/anthropic/claude-haiku-5.5".
export default copilot({
  version: "1.0.105",
  provider: OPENROUTER,
  models: {
    "anthropic/claude-haiku-5.5": [],
    "anthropic/claude-sonnet-5.5": [],
    "anthropic/claude-opus-5.5": [],
    "openai/gpt-5.5": [],
  },
});
