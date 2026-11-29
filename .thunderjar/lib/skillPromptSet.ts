import { declarePromptSet } from "thunderjar";

/** The commit of this repository the skills are taken from. Push a change to a skill, then update this to test it. */
export const SKILLS_COMMIT = "b710096ee5344a424735fa775a7bbff72cd6a5c9";

/**
 * A promptset of one skill from this repository, at SKILLS_COMMIT: installed into .agents/skills/
 * (Copilot, Codex, OpenCode), with .claude/skills/ linked to it (Claude Code), and committed. Only
 * those are committed: a code state may leave changes uncommitted on purpose, e.g. ts-small-dirty.
 */
export const skillPromptSet = (skill: string) =>
  declarePromptSet({
    config: { repo: "https://github.com/dwjohnston/agent-skills", commit: SKILLS_COMMIT, skill },
    applyParameter: (config) => `RUN git clone --quiet ${config.repo} /tmp/agent-skills \\
  && git -C /tmp/agent-skills checkout --quiet --detach ${config.commit} \\
  && mkdir -p /workspace/.agents/skills /workspace/.claude \\
  && cp -r /tmp/agent-skills/skills/${config.skill} /workspace/.agents/skills/ \\
  && ln -s ../.agents/skills /workspace/.claude/skills \\
  && rm -rf /tmp/agent-skills \\
  && cd /workspace && git add .agents/skills/${config.skill} .claude/skills && git commit --quiet -m "Thunderjar: apply promptSet"`,
  });
