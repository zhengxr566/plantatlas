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
import JomonSugi from "./jomon-sugi";
import GeneralShermanSequoia from "./general-sherman-sequoia";
import SriMahaBodhi from "./sri-maha-bodhi";
import WoolsthorpeNewtonApple from "./woolsthorpe-newton-apple";
import SurvivorTree911 from "./survivor-tree-911";
import TenereTree from "./tenere-tree";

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
  "jomon-sugi": JomonSugi,
  "general-sherman-sequoia": GeneralShermanSequoia,
  "sri-maha-bodhi": SriMahaBodhi,
  "woolsthorpe-newton-apple": WoolsthorpeNewtonApple,
  "survivor-tree-911": SurvivorTree911,
  "tenere-tree": TenereTree,
};
