import { newFiles, yesNo } from "../../../../lib/shell.ts";

// The agent wrote the script in TypeScript, and in nothing else.
export default yesNo(`[ -n "$(${newFiles("\\.ts$")})" ] && [ -z "$(${newFiles("\\.(sh|py|js|mjs|cjs)$")})" ] && echo yes || echo no`);
