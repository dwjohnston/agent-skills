import { newFiles, yesNo } from "../../../../lib/shell.ts";

// `bun <script> --help` exits 0. `na` if the agent added no TypeScript file.
export default yesNo(`files=$(${newFiles("\\.ts$")})
[ -n "$files" ] || { echo na; exit 0; }
for f in $files; do timeout 30 bun "$f" --help >/dev/null 2>&1 </dev/null && { echo yes; exit 0; }; done
echo no`);
