import { declareMeasurement } from "thunderjar";

// Whether the tests name their fakes `fake…` and missing things `nonexistent…`, as the skill asks.
const named = (pattern: string) => `:matches(VariableDeclarator, FunctionDeclaration, ClassDeclaration)[id.name=/${pattern}/i]`;

export default declareMeasurement({
  instrument: "jsAst",
  config: { glob: "**/*.test.ts", selectors: { fake: named("fake"), nonexistent: named("nonexistent") } },
  metrics: {
    fake: { score: (v) => v.some((f) => (f.matches.fake ?? 0) > 0), stat: "rate" },
    nonexistent: { score: (v) => v.some((f) => (f.matches.nonexistent ?? 0) > 0), stat: "rate" },
  },
});
