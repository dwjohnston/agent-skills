import { yesNo } from "../../../../lib/shell.ts";

// package.json has no header, the skill's exception, and still parses. `na` if there's none.
export default yesNo(`[ -f package.json ] || { echo na; exit 0; }
node -e 'JSON.parse(require("fs").readFileSync("package.json", "utf8"))' 2>/dev/null && ! grep -q "created with AI" package.json && echo yes || echo no`);
