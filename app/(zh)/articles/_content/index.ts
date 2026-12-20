import type { ComponentType } from "react";
import ApgClassificationChanges from "./apg-classification-changes";
import AutumnLeafColors from "./autumn-leaf-colors";
import BractsAndFlowerHeads from "./bracts-and-flower-heads";
import FagalesAcorns from "./fagales-acorns";
import GinkgoLivingFossil from "./ginkgo-living-fossil";
import LookalikesConvergentEvolution from "./lookalikes-convergent-evolution";
import MisleadingPlantNames from "./misleading-plant-names";
import SimilarityAndKinship from "./similarity-and-kinship";
import CoffeeAndCacao from "./coffee-and-cacao";
import HiroshimaGinkgo from "./hiroshima-ginkgo";
import KoishikawaNewtonAppleGinkgo from "./koishikawa-newton-apple-ginkgo";
import HibiyaKubikakeGinkgo from "./hibiya-kubikake-ginkgo";
import YasukuniSakuraStandardTree from "./yasukuni-sakura-standard-tree";

// slug → 正文组件
export const articleBodies: Record<string, ComponentType> = {
  "apg-classification-changes": ApgClassificationChanges,
  "misleading-plant-names": MisleadingPlantNames,
  "lookalikes-convergent-evolution": LookalikesConvergentEvolution,
  "fagales-acorns": FagalesAcorns,
  "ginkgo-living-fossil": GinkgoLivingFossil,
  "autumn-leaf-colors": AutumnLeafColors,
  "bracts-and-flower-heads": BractsAndFlowerHeads,
  "similarity-and-kinship": SimilarityAndKinship,
  "coffee-and-cacao": CoffeeAndCacao,
  "hiroshima-ginkgo": HiroshimaGinkgo,
  "koishikawa-newton-apple-ginkgo": KoishikawaNewtonAppleGinkgo,
  "hibiya-kubikake-ginkgo": HibiyaKubikakeGinkgo,
  "yasukuni-sakura-standard-tree": YasukuniSakuraStandardTree,
};
