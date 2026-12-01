import type { ComponentType } from "react";
import ApgClassificationChanges from "./apg-classification-changes";

// slug → 正文组件
export const articleBodies: Record<string, ComponentType> = {
  "apg-classification-changes": ApgClassificationChanges,
};
