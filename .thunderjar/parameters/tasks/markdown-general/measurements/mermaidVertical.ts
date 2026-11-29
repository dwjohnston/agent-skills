import { yesNo } from "../../../../lib/shell.ts";

// README.md's Mermaid diagrams are top to bottom, as the skill asks. `na` if it has none.
export default yesNo(`[ -f README.md ] && grep -Eq '^\\s*\`\`\`mermaid' README.md || { echo na; exit 0; }
grep -Eq '^\\s*(flowchart|graph) (LR|RL|BT)' README.md && echo no || echo yes`);
