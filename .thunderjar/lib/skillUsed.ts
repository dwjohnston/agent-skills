import { declareMeasurement } from "thunderjar";

/** Whether the agent invoked `skill`, e.g. through Claude Code's Skill tool. */
export const skillInvoked = (skill: string) =>
  declareMeasurement({
    instrument: "skillInvoked",
    config: { skills: [skill] },
    metrics: { invoked: { score: (v) => v[skill], stat: "rate" } },
  });

/** Whether the agent read `skill`'s SKILL.md with a read tool or a shell command, as a harness that has no skill tool does. */
export const skillRead = (skill: string) => {
  const path = `**/${skill}/SKILL.md`;
  return declareMeasurement({
    instrument: "fileRead",
    config: { paths: [path] },
    metrics: { read: { score: (v) => v[path], stat: "rate" } },
  });
};
