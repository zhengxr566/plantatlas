import { externalPhotos, type ExternalPhoto } from "@/data/externalPhotos";
import { loadContributedPhotos, loadPhotos, type PlantPhoto } from "@/lib/loadPhotos";

export type { ExternalPhoto };

export function getExternalPhoto(id: string) {
  return externalPhotos.find((p) => p.id === id);
}

// 某种植物的外部图片。本站已有实拍图或读者投稿的部位不再使用外部图片。
export function externalPhotosFor(plant: string, ownPhotos: PlantPhoto[] = loadPhotos()) {
  const ownParts = new Set(
    [...ownPhotos, ...loadContributedPhotos()].filter((p) => p.plant === plant).map((p) => p.part)
  );
  return externalPhotos.filter((p) => p.plant === plant && !ownParts.has(p.part));
}

// 外部图片对应的本站实拍图（同一植物、同一部位）。有就优先显示实拍图。
export function ownPhotoReplacing(external: ExternalPhoto) {
  return loadPhotos().find((p) => p.plant === external.plant && p.part === external.part);
}
