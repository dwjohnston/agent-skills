// AI-generated: runs every test case in .thunderjar/test-cases, 10 iterations, against the models below.
import { $, Glob } from "bun";

const iterations = 5;

const harnessModels = [
  "claude-code-2.1.311/claude-haiku-5-5",
  "claude-code-2.1.311/claude-sonnet-5-5",
  "claude-code-2.1.311/claude-opus-5-5",
  "copilot-1.0.105/deepseek/deepseek-v4.1-flash",
  "copilot-1.0.105/google/gemini-4-argon",
  "copilot-1.0.105/google/gemini-4-neon",
  "copilot-1.0.105/google/gemini-4-hydrogen",
  "copilot-1.0.105/google/gemini-4-carbon",
  "copilot-1.0.105/openai/gpt-6-luna",
  "copilot-1.0.105/openai/gpt-6.1-terra",
  "copilot-1.0.105/openai/gpt-6.1-sol",
];

const testCases = [...new Glob("*.ts").scanSync(".thunderjar/test-cases")]
  .map((f) => f.replace(/\.ts$/, ""))
  .sort();

const extraArgs = process.argv.slice(2); // e.g. --dry-run, --concurrency 4
const failed: string[] = [];

for (const testCase of testCases) {
  console.log(`\n=== ${testCase} ===`);
  const { exitCode } = await $`bunx thunderjar run ${testCase} --iterations ${iterations} --harness-model ${harnessModels.join(",")} ${extraArgs}`.nothrow();
  if (exitCode !== 0) failed.push(testCase);
}

console.log(`\n${testCases.length - failed.length}/${testCases.length} test cases succeeded.`);
if (failed.length) {
  console.log(`Failed: ${failed.join(", ")}`);
  process.exit(1);
}
