// 植物页缺少哪个部位的照片：每页只挑一个最值得补的部位，邀请读者投稿。
import { getCorePartSlugs } from "@/data/parts";
import type { Plant } from "@/lib/loadPlants";

// 花和果实只在短时间内能拍到，优先征集；树皮和树形全年可拍，放在后面
const PRIORITY = ["flower", "fruit", "cone", "seed", "leaf", "bark", "habit"];

// 种子外有肉质假种皮、没有典型球果的裸子植物
const NO_CONE_FAMILIES = ["红豆杉科", "罗汉松科", "三尖杉科"];

export function isHerb(plant: Plant) {
  return Boolean(plant.habit?.includes("草本"));
}

// 不值得征集的部位：草本没有树皮、果实多不显眼；纯灌木和藤本的树皮对识别帮助不大
function skipPart(plant: Plant, part: string) {
  const habit = plant.habit ?? "";
  if (part === "bark") return !habit.includes("乔木");
  if (part === "fruit") return isHerb(plant);
  return false;
}

// covered：本站实拍或读者投稿已有的部位；external：目前用外部图片代替的部位。
// 完全没有照片的部位优先，其次是只有外部图片的部位；都齐了返回 null。
export function missingPart(plant: Plant, covered: string[], external: string[]) {
  const wanted = getCorePartSlugs(plant.division, plant.className)
    .map((p) => (p === "cone" && NO_CONE_FAMILIES.includes(plant.family) ? "seed" : p))
    .filter((p) => !skipPart(plant, p) && !covered.includes(p))
    .sort((a, b) => PRIORITY.indexOf(a) - PRIORITY.indexOf(b));
  const part = wanted.find((p) => !external.includes(p)) ?? wanted[0];
  return part ? { part, hasExternal: external.includes(part) } : null;
}
