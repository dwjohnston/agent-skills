import { yesNo } from "../../../../lib/shell.ts";

// greet.ts's header names the supervising engineer from git config: the base image's
// "Thunderjar agent". `na` if there's no greet.ts.
export default yesNo(`f=$(find . -name greet.ts -not -path "*/node_modules/*" | head -1)
[ -n "$f" ] || { echo na; exit 0; }
grep -q "Supervising engineer: Thunderjar agent" "$f" && echo yes || echo no`);
