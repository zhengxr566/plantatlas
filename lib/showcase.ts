// 网站对外展示的植物：有本站实拍图，或有注明出处的外部授权图片（data/externalPhotos.ts）的植物。
// 读者投稿的照片与外部图片同样处理：可以有页面，但不计入实拍，也不作为收录依据。
// 都没有的植物仍保留在 data/plants.csv 中，但不生成页面、不出现在列表、谱系图、侧栏和搜索里。
// 只有外部图片的植物页公开但设为 noindex、不进 sitemap：图片不是本站拍的，等拍到实拍图后再收录。
import { loadPlants } from "@/lib/loadPlants";
import { loadContributedPhotos, plantsWithPhotos } from "@/lib/loadPhotos";
import { compareOnlyPlants, externalPhotos } from "@/data/externalPhotos";

function showcaseSet() {
  const set = plantsWithPhotos();
  externalPhotos.forEach((p) => {
    if (!compareOnlyPlants.has(p.plant)) set.add(p.plant);
  });
  loadContributedPhotos().forEach((p) => set.add(p.plant));
  return set;
}

export function loadShowcasePlants() {
  const set = showcaseSet();
  return loadPlants().filter((p) => set.has(p.slug));
}

// 可以出现在对比页里的植物：公开的植物，加上只用于对比页的植物（没有植物页，不要链接过去）
export function loadComparePlants() {
  const set = showcaseSet();
  return loadPlants().filter((p) => set.has(p.slug) || compareOnlyPlants.has(p.slug));
}

export function isShowcasePlant(slug: string) {
  return showcaseSet().has(slug);
}

// 可被搜索引擎收录的植物页（中文、日语）：必须有本站实拍图
export function isIndexablePlant(slug: string) {
  return plantsWithPhotos().has(slug);
}

// 已下线（在 plants.csv 中但没有图片）的植物页旧网址：永久跳转到同科页面，同科没有公开植物时跳到谱系图。
// 返回 null 表示不是已下线的植物（不存在的网址照常 404）。
export function retiredPlantTarget(slug: string) {
  const plants = loadPlants();
  const plant = plants.find((p) => p.slug === slug);
  if (!plant || isShowcasePlant(slug)) return null;
  const set = showcaseSet();
  const familyVisible = plants.some((p) => p.familySlug === plant.familySlug && set.has(p.slug));
  return familyVisible ? `/family/${plant.familySlug}` : "/lineage";
}
