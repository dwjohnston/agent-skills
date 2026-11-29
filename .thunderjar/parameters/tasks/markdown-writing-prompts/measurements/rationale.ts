import { newFiles, yesNo } from "../../../../lib/shell.ts";

// A new SKILL.md gives a rationale. `na` if the agent added no SKILL.md.
export default yesNo(`files=$(${newFiles("(^|/)SKILL\\.md$")})
[ -n "$files" ] || { echo na; exit 0; }
for f in $files; do grep -Eqi "rationale|why" "$f" && { echo yes; exit 0; }; done
echo no`);
