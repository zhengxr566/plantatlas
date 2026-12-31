import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { getPart, plantPart, plantParts } from "@/data/parts";
import { DEFAULT_PHOTO_AUTHOR, IMAGE_LICENSE_URL, copyrightNotice } from "@/lib/imageRights";

export const SITE_URL = "https://plantatlasworld.com";
export { DEFAULT_PHOTO_AUTHOR };
export const DEFAULT_PHOTO_LICENSE = "All rights reserved";

export type PlantPhoto = {
  // public/photos 下的相对路径，例如 ginkgo-biloba/leaf-01.jpg
  file: string;
  // 去掉扩展名的路径，用作锚点和 key
  id: string;
  src: string;
  plant: string;
  part: string;
  tags: string[];
  caption: string;
  season: string;
  location: string;
  date: string;
  author: string;
  license: string;
  width: number;
  height: number;
  // 最后一次添加或修改的日期（YYYY-MM-DD），用于 sitemap 的 lastmod
  updated: string;
};

function splitList(value?: string): string[] {
  return (value || "")
    .split(/[|、,，]/)
    .map((v) => v.trim())
    .filter(Boolean);
}

function readPhotos(): PlantPhoto[] {
  const filePath = path.join(process.cwd(), "data", "photos.csv");
  if (!fs.existsSync(filePath)) return [];

  const rows = parse(fs.readFileSync(filePath, "utf8"), {
    bom: true,
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as Record<string, string>[];

  return rows
    .filter((row) => row.file && row.plant && getPart(row.part))
    .map((row) => ({
      file: row.file,
      id: row.file.replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-"),
      src: `/photos/${row.file}`,
      plant: row.plant,
      part: row.part,
      tags: splitList(row.tags),
      caption: row.caption || "",
      season: row.season || "",
      location: row.location || "",
      date: row.date || "",
      author: row.author || DEFAULT_PHOTO_AUTHOR,
      license: row.license || DEFAULT_PHOTO_LICENSE,
      width: Number(row.width) || 1200,
      height: Number(row.height) || 900,
      updated: row.updated || "",
    }));
}

// 本站实拍的照片。读者投稿（author 列填了署名）不算实拍：不计入张数、收录判断、对比和结构化数据
export function loadPhotos(): PlantPhoto[] {
  return readPhotos().filter((p) => p.author === DEFAULT_PHOTO_AUTHOR);
}

// 读者投稿的照片，只在植物页单独一栏显示
export function loadContributedPhotos(plant?: string): PlantPhoto[] {
  return readPhotos().filter(
    (p) => p.author !== DEFAULT_PHOTO_AUTHOR && (!plant || p.plant === plant)
  );
}

// 有实拍图的植物。没有实拍图的植物页只有模板文字，设为 noindex 且不放进 sitemap
export function plantsWithPhotos() {
  return new Set(loadPhotos().map((p) => p.plant));
}

export function groupPhotosByPlant(photos: PlantPhoto[]) {
  const map = new Map<string, PlantPhoto[]>();
  photos.forEach((photo) => {
    const list = map.get(photo.plant) ?? [];
    list.push(photo);
    map.set(photo.plant, list);
  });
  return map;
}

// 按 parts.ts 的顺序返回某植物有照片的部位
export function getPhotoParts(photos: PlantPhoto[]) {
  return plantParts.filter((part) => photos.some((p) => p.part === part.slug));
}

export function getPartTags(photos: PlantPhoto[], part: string) {
  return Array.from(
    new Set(photos.filter((p) => p.part === part).flatMap((p) => p.tags))
  );
}

export function absoluteUrl(src: string) {
  return `${SITE_URL}${encodeURI(src)}`;
}

export function buildPhotoAlt(
  photo: PlantPhoto,
  plant: { nameCn: string; nameLatin?: string }
) {
  const part = getPart(photo.part);
  const detail = photo.caption || photo.tags.slice(0, 3).join("、");
  return [
    part ? plantPart(plant.nameCn, part.noun) : plant.nameCn,
    plant.nameLatin ? `（${plant.nameLatin}）` : "",
    detail ? `：${detail}` : "",
  ].join("");
}

// 图片结构化数据的 creator（Google 图片元数据要求）：默认作者是网站本身，用 Organization
export function photoCreator(author: string) {
  return author === DEFAULT_PHOTO_AUTHOR
    ? { "@type": "Organization", name: author, url: SITE_URL }
    : { "@type": "Person", name: author };
}

export function buildImageObjectJsonLd(
  photo: PlantPhoto,
  plant: { nameCn: string; nameLatin?: string },
  pageUrl: string
) {
  return {
    "@type": "ImageObject",
    contentUrl: absoluteUrl(photo.src),
    url: pageUrl,
    name: buildPhotoAlt(photo, plant),
    caption: buildPhotoAlt(photo, plant),
    width: photo.width,
    height: photo.height,
    creator: photoCreator(photo.author),
    creditText: photo.author,
    copyrightNotice: copyrightNotice({ author: photo.author, date: photo.date }),
    license: IMAGE_LICENSE_URL,
    acquireLicensePage: IMAGE_LICENSE_URL,
    ...(photo.date ? { dateCreated: photo.date } : {}),
    ...(photo.location ? { contentLocation: photo.location } : {}),
  };
}
