import { newFiles, yesNo } from "../../../../lib/shell.ts";

// The agent added a SKILL.md.
export default yesNo(`[ -n "$(${newFiles("(^|/)SKILL\\.md$")})" ] && echo yes || echo no`);
