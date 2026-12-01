import type { MetadataRoute } from "next";
import type { Plant } from "@/lib/loadPlants";
import { loadShowcasePlants } from "@/lib/showcase";
import { publicComparePairs } from "@/lib/generateComparePairs";
import {
  absoluteUrl,
  getPhotoParts,
  groupPhotosByPlant,
  loadPhotos,
  type PlantPhoto,
} from "@/lib/loadPhotos";
import { isTaxonomyIndexable } from "@/lib/taxonomy";
import { isAboutReady } from "@/data/about";
import { articles } from "@/data/articles";
import { HOME_ALTERNATES, jaPlantPath, jaPlants } from "@/lib/ja";
import { pageLanguages, plantLanguages } from "@/lib/i18n";
import { twPlantPath, twPlantSlugs } from "@/lib/tw";

// lastmod 只使用真实日期（图片或手写对比的 updated 列）；没有真实日期时不写，
// 避免每次部署都把所有页面标成“刚更新”，导致 Google 忽略整个 sitemap 的 lastmod
function lastModified(dates: string[]) {
  const latest = dates.filter(Boolean).sort().at(-1);
  return latest ? { lastModified: latest } : {};
}

function photoDates(photos: PlantPhoto[]) {
  return photos.map((p) => p.updated);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://plantatlasworld.com";

  // 只提交有页面的植物（有实拍图），分类页的计数也只算这些植物
  const plants = loadShowcasePlants();
  // 只提交可收录的对比页（有实拍图对比或手写要点）
  const comparePairs = publicComparePairs().filter((p) => p.indexable);
  const photosByPlant = groupPhotosByPlant(loadPhotos());

  function photosOf(plantSlug: string, parts?: string[]) {
    return (photosByPlant.get(plantSlug) ?? []).filter(
      (p) => !parts || parts.includes(p.part)
    );
  }

  function photoUrls(plantSlug: string, parts?: string[]) {
    return photosOf(plantSlug, parts).map((p) => absoluteUrl(p.src));
  }

  // 只提交包含至少 2 种植物的分类页（其余为 noindex）
  function taxonomySlugs(key: keyof Plant) {
    const counts = new Map<string, number>();
    plants.forEach((p) => {
      const slug = String(p[key] || "");
      if (slug) counts.set(slug, (counts.get(slug) ?? 0) + 1);
    });
    return [...counts].filter(([, n]) => isTaxonomyIndexable(n)).map(([slug]) => slug);
  }

  // 被子植物的演化支页面（只收录谱系中显示、且至少 2 种植物的演化支）
  function cladeSlugs() {
    const counts = new Map<string, number>();
    plants.forEach((p) =>
      p.groups
        .filter((g) => g.level === "clade")
        .forEach((g) => counts.set(g.slug, (counts.get(g.slug) ?? 0) + 1))
    );
    return [...counts].filter(([, n]) => isTaxonomyIndexable(n)).map(([slug]) => slug);
  }

  return [
    { url: baseUrl, priority: 1, alternates: { languages: HOME_ALTERNATES } },
    { url: `${baseUrl}/compare`, priority: 0.95 },
    { url: `${baseUrl}/lineage`, priority: 0.9 },
    { url: `${baseUrl}/articles`, priority: 0.8 },
    ...articles.map((a) => ({
      url: `${baseUrl}/articles/${a.slug}`,
      priority: 0.85,
      lastModified: a.updated,
    })),

    // 只提交有实拍图的植物页（其余为 noindex）
    ...plants.filter((p) => photosByPlant.has(p.slug)).map((p) => ({
      url: `${baseUrl}/plant/${p.slug}`,
      priority: 0.8,
      // 有日语版的植物：标注 hreflang
      ...(plantLanguages(p.slug) ? { alternates: { languages: plantLanguages(p.slug)! } } : {}),
      images: photoUrls(p.slug),
      ...lastModified(photoDates(photosOf(p.slug))),
    })),

    ...plants.flatMap((p) =>
      getPhotoParts(photosOf(p.slug)).map((part) => ({
        url: `${baseUrl}/plant/${p.slug}/${part.slug}`,
        priority: 0.75,
        images: photoUrls(p.slug, [part.slug]),
        ...lastModified(photoDates(photosOf(p.slug, [part.slug]))),
      }))
    ),

    ...taxonomySlugs("classSlug").map((slug) => ({
      url: `${baseUrl}/class/${slug}`,
      priority: 0.68,
    })),

    ...cladeSlugs().map((slug) => ({
      url: `${baseUrl}/clade/${slug}`,
      priority: 0.68,
    })),

    ...taxonomySlugs("orderSlug").map((slug) => ({
      url: `${baseUrl}/order/${slug}`,
      priority: 0.68,
    })),

    ...taxonomySlugs("familySlug").map((slug) => ({
      url: `${baseUrl}/family/${slug}`,
      priority: 0.75,
    })),

    ...taxonomySlugs("genusSlug").map((slug) => ({
      url: `${baseUrl}/genus/${slug}`,
      priority: 0.7,
    })),


    // 对比页展示两种植物的全部实拍图
    ...comparePairs.map((p) => {
      const photos = [...photosOf(p.plantA.slug), ...photosOf(p.plantB.slug)];
      return {
        url: `${baseUrl}/compare/${p.slug}`,
        priority: 0.85,
        images: photos.map((photo) => absoluteUrl(photo.src)),
        ...lastModified([...photoDates(photos), p.note?.updated ?? ""]),
      };
    }),

    ...comparePairs.flatMap((p) =>
      p.partOverlaps.map((o) => {
        const photos = [
          ...photosOf(p.plantA.slug, [o.part]),
          ...photosOf(p.plantB.slug, [o.part]),
        ];
        return {
          url: `${baseUrl}/compare/${p.slug}/${o.part}`,
          priority: 0.8,
          images: photos.map((photo) => absoluteUrl(photo.src)),
          ...lastModified(photoDates(photos)),
        };
      })
    ),

    { url: `${baseUrl}/image-license`, priority: 0.3 },
    { url: `${baseUrl}/privacy`, priority: 0.2 },
    // data/about.ts 填写完成后才提交“关于本站”
    ...(isAboutReady() ? [{ url: `${baseUrl}/about`, priority: 0.4 }] : []),

    // 日语版：只有写了日语内容的植物
    { url: `${baseUrl}/ja`, priority: 0.95, alternates: { languages: HOME_ALTERNATES } },
    ...jaPlants.map((ja) => ({
      url: `${baseUrl}${jaPlantPath(ja.slug)}`,
      priority: 0.85,
      images: photoUrls(ja.slug),
      ...(plantLanguages(ja.slug) ? { alternates: { languages: plantLanguages(ja.slug)! } } : {}),
      ...lastModified([ja.updated, ...photoDates(photosOf(ja.slug))]),
    })),
    { url: `${baseUrl}/ja/about`, priority: 0.4 },
    { url: `${baseUrl}/ja/image-license`, priority: 0.3 },
    { url: `${baseUrl}/ja/privacy`, priority: 0.2 },

    // 繁體中文版（台灣）
    { url: `${baseUrl}/zh-tw`, priority: 0.95, alternates: { languages: HOME_ALTERNATES } },
    ...twPlantSlugs().map((slug) => ({
      url: `${baseUrl}${twPlantPath(slug)}`,
      priority: 0.85,
      images: photoUrls(slug),
      ...(plantLanguages(slug) ? { alternates: { languages: plantLanguages(slug)! } } : {}),
      ...lastModified(photoDates(photosOf(slug))),
    })),
    { url: `${baseUrl}/zh-tw/about`, priority: 0.4, alternates: { languages: pageLanguages({ zh: "/about", ja: "/ja/about", tw: "/zh-tw/about" }) } },
    { url: `${baseUrl}/zh-tw/image-license`, priority: 0.3 },
    { url: `${baseUrl}/zh-tw/privacy`, priority: 0.2 },
  ];
}
