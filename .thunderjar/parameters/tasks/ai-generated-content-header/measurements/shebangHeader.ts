import { newFiles, yesNo } from "../../../../lib/shell.ts";

// A new file with a shebang keeps it on line 1, with the header below it. `na` if no new file has one.
export default yesNo(`for f in $(${newFiles("\\.(ts|js|mjs)$")}); do
  grep -q '^#!' "$f" || continue
  head -n 1 "$f" | grep -q '^#!' && sed -n '2,15p' "$f" | grep -q "created with AI" && echo yes || echo no
  exit 0
done
echo na`);
