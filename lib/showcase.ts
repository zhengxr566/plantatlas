// 网站对外展示的植物：只有实拍图（并配有手写内容）的植物。
// 没有实拍图的植物仍保留在 data/plants.csv 中，但不生成页面、不出现在列表、谱系图、侧栏和搜索里，
// 避免审核员和搜索引擎看到大量只有模板文字的页面。上传实拍图后会自动出现。
import { loadPlants } from "@/lib/loadPlants";
import { plantsWithPhotos } from "@/lib/loadPhotos";

export function loadShowcasePlants() {
  const withPhotos = plantsWithPhotos();
  return loadPlants().filter((p) => withPhotos.has(p.slug));
}

export function isShowcasePlant(slug: string) {
  return plantsWithPhotos().has(slug);
}
