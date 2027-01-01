import { getPart, plantParts } from "@/data/parts";
import { externalPhotosFor, type ExternalPhoto } from "@/lib/externalPhotos";
import type { ComparePair } from "@/lib/generateComparePairs";
import { loadPhotos, type PlantPhoto } from "@/lib/loadPhotos";

export type CoverPhoto = PlantPhoto | ExternalPhoto;

// 手写要点的小标题（“叶裂”“翅果”“树皮”等）对应的部位，按顺序匹配
const PART_HINTS: [RegExp, string][] = [
  [/球果/, "cone"],
  [/果|壳斗/, "fruit"],
  [/花|苞片/, "flower"],
  [/树皮/, "bark"],
  [/树形|树冠/, "habit"],
  [/叶|锯齿|侧脉/, "leaf"],
];
const FALLBACK_PARTS = ["leaf", "flower", "fruit", "cone", "bark", "habit"];

export function isExternalPhoto(photo: CoverPhoto): photo is ExternalPhoto {
  return "sourceUrl" in photo;
}

function partPhoto(slug: string, part: string, photos: PlantPhoto[]): CoverPhoto | undefined {
  return (
    photos.find((p) => p.plant === slug && p.part === part) ??
    externalPhotosFor(slug, photos).find((p) => p.part === part)
  );
}

// 对比卡片的两张图：取两种植物同一部位的照片，优先用第一条要点说的部位，让卡片本身就能看出区别
export function pairCover(pair: ComparePair, preferred?: string) {
  const photos = loadPhotos();
  const hinted = (pair.note?.keyPoints ?? []).flatMap((point) => {
    const label = point.split("：")[0];
    const hit = PART_HINTS.find(([re]) => re.test(label));
    return hit ? [hit[1]] : [];
  });
  for (const part of [...(preferred ? [preferred] : []), ...hinted, ...FALLBACK_PARTS]) {
    const a = partPhoto(pair.plantA.slug, part, photos);
    const b = partPhoto(pair.plantB.slug, part, photos);
    if (a && b) return { a, b, part: getPart(part)! };
  }
  return undefined;
}

// 卡片上的一句话：第一条手写要点；没有要点时列出可以对比的部位
export function pairSummary(pair: ComparePair) {
  const first = pair.note?.keyPoints[0];
  if (first) return first;
  const parts = plantParts.filter((p) => pair.partOverlaps.some((o) => o.part === p.slug)).map((p) => p.nameCn);
  return parts.length > 0 ? `可并排对比${parts.join("、")}。` : "";
}
