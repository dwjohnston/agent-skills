import { newFiles, yesNo } from "../../../../lib/shell.ts";

// A Markdown file the agent added shows a TypeScript block inside a longer fence, of four or more
// backticks, as the skill asks. `na` if it added no Markdown file.
export default yesNo(`files=$(${newFiles("\\.md$")})
[ -n "$files" ] || { echo na; exit 0; }
for f in $files; do
  grep -Eq '^\\s*\`{4,}' "$f" && grep -Eq '^\\s*\`{3}(typescript|ts)\\b' "$f" && { echo yes; exit 0; }
done
echo no`);
