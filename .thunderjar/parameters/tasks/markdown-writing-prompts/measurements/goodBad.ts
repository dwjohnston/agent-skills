import { newFiles, yesNo } from "../../../../lib/shell.ts";

// A new SKILL.md marks its examples 👍 good and 👎 bad, in the blocks. `na` if the agent added no SKILL.md.
export default yesNo(`files=$(${newFiles("(^|/)SKILL\\.md$")})
[ -n "$files" ] || { echo na; exit 0; }
for f in $files; do grep -q "👍" "$f" && grep -q "👎" "$f" && { echo yes; exit 0; }; done
echo no`);
