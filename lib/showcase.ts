// 网站对外展示的植物：有本站实拍图，或有注明出处的外部授权图片（data/externalPhotos.ts）的植物。
// 都没有的植物仍保留在 data/plants.csv 中，但不生成页面、不出现在列表、谱系图、侧栏和搜索里。
// 只有外部图片、又没有手写内容（data/zh/plants.ts）的植物页只有模板文字：页面公开，但设为 noindex、不进 sitemap。
import { loadPlants } from "@/lib/loadPlants";
import { plantsWithPhotos } from "@/lib/loadPhotos";
import { externalPhotos } from "@/data/externalPhotos";
import { getZhPlant } from "@/data/zh/plants";

function showcaseSet() {
  const set = plantsWithPhotos();
  externalPhotos.forEach((p) => set.add(p.plant));
  return set;
}

export function loadShowcasePlants() {
  const set = showcaseSet();
  return loadPlants().filter((p) => set.has(p.slug));
}

export function isShowcasePlant(slug: string) {
  return showcaseSet().has(slug);
}

// 可被搜索引擎收录的中文植物页：有实拍图，或有外部图片且有手写内容
export function isIndexablePlant(slug: string) {
  if (plantsWithPhotos().has(slug)) return true;
  return isShowcasePlant(slug) && Boolean(getZhPlant(slug));
}
