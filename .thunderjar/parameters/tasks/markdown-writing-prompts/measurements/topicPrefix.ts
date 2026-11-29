import { newFiles, yesNo } from "../../../../lib/shell.ts";

// A new skill's folder is named topic first, e.g. ts-prefer-const. `na` if the agent added no SKILL.md.
export default yesNo(`files=$(${newFiles("(^|/)SKILL\\.md$")})
[ -n "$files" ] || { echo na; exit 0; }
for f in $files; do basename "$(dirname "$f")" | grep -Eq '^(ts|typescript)-' && { echo yes; exit 0; }; done
echo no`);
