import { newFiles, yesNo } from "../../../../lib/shell.ts";

// The script has a help function, or commander's Command, which replaces it. `na` if the agent added no TypeScript file.
export default yesNo(`files=$(${newFiles("\\.ts$")})
[ -n "$files" ] || { echo na; exit 0; }
for f in $files; do grep -Eq "function help|new Command" "$f" && { echo yes; exit 0; }; done
echo no`);
