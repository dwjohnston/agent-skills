import { declareMeasurement } from "thunderjar";

/**
 * A shell snippet that lists the files the agent added, committed or not, one per line, whose
 * path matches `pattern`, an extended regular expression. Skills the promptset installed aren't
 * among them: they're in refs/thunderjar/start.
 */
export const newFiles = (pattern: string) =>
  `{ git ls-files --others --exclude-standard; git diff --name-only --diff-filter=A refs/thunderjar/start; } | sort -u | grep -E '${pattern}'`;

/**
 * A measurement of `command`, a shell script that prints `yes`, `no` or `na`: `na` when the
 * check doesn't apply to the run, e.g. there's no file to check, which scores undefined.
 */
export const yesNo = (command: string) =>
  declareMeasurement({
    instrument: "shell",
    config: { command },
    metrics: {
      passed: {
        score: (v) => (v.stdout.trim() === "na" ? undefined : v.stdout.trim() === "yes"),
        stat: "rate",
      },
    },
  });
