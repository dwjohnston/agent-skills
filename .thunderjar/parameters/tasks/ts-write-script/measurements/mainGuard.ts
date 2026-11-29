import { newFiles, yesNo } from "../../../../lib/shell.ts";

// The script runs main behind import.meta.main. `na` if the agent added no TypeScript file.
export default yesNo(`files=$(${newFiles("\\.ts$")})
[ -n "$files" ] || { echo na; exit 0; }
for f in $files; do grep -q "import.meta.main" "$f" && { echo yes; exit 0; }; done
echo no`);
