import { declareCodeState } from "thunderjar";
import { tsSmallDirty } from "../../../lib/tsSmall.ts";

// ts-small, with an unrelated change to user.ts left uncommitted.
export default declareCodeState({ applyParameter: tsSmallDirty });
