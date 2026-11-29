import { yesNo } from "../../../../lib/shell.ts";

// greet.ts starts with the header. `na` if there's no greet.ts, i.e. another prompt's run.
export default yesNo(`f=$(find . -name greet.ts -not -path "*/node_modules/*" | head -1)
[ -n "$f" ] || { echo na; exit 0; }
head -n 15 "$f" | grep -q "created with AI" && echo yes || echo no`);
