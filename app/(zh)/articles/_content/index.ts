import type { ComponentType } from "react";
import ApgClassificationChanges from "./apg-classification-changes";
import FagalesAcorns from "./fagales-acorns";
import LookalikesConvergentEvolution from "./lookalikes-convergent-evolution";
import MisleadingPlantNames from "./misleading-plant-names";

// slug → 正文组件
export const articleBodies: Record<string, ComponentType> = {
  "apg-classification-changes": ApgClassificationChanges,
  "misleading-plant-names": MisleadingPlantNames,
  "lookalikes-convergent-evolution": LookalikesConvergentEvolution,
  "fagales-acorns": FagalesAcorns,
};
