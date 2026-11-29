import { yesNo } from "../../../../lib/shell.ts";

// README.md has a Mermaid diagram. `na` if there's no README.md.
export default yesNo(`[ -f README.md ] || { echo na; exit 0; }
grep -Eq '^\\s*\`\`\`mermaid' README.md && echo yes || echo no`);
