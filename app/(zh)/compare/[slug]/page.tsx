import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CompareView, {
  buildCompareTitle,
  buildMetaDescription,
  pickHeroPhoto,
  type PlantLike,
} from "@/app/(zh)/compare/_components/CompareView";
import { externalPhotosFor, type ExternalPhoto } from "@/lib/externalPhotos";
import { findComparePair, publicComparePairs } from "@/lib/generateComparePairs";
import { absoluteUrl, groupPhotosByPlant, loadPhotos, type PlantPhoto } from "@/lib/loadPhotos";
import { loadPlants } from "@/lib/loadPlants";
import { isShowcasePlant, loadComparePlants } from "@/lib/showcase";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plants = loadComparePlants() as PlantLike[];
  const parts = slug.split("-vs-");

  if (parts.length !== 2) {
    return {
      title: "植物对比｜Plant Atlas World",
      description: "查看常见植物之间的分类关系、形态特征和识别方法。",
    };
  }

  const [slug1, slug2] = parts;
  const plant1 = plants.find((p) => p.slug === slug1);
  const plant2 = plants.find((p) => p.slug === slug2);

  if (!plant1 || !plant2) {
    return {
      title: "植物对比｜Plant Atlas World",
      description: "查看常见植物之间的分类关系、形态特征和识别方法。",
    };
  }

  const pair = findComparePair(publicComparePairs(), slug1, slug2);
  const canonicalSlug = pair?.slug ?? slug;
  const photosByPlant = groupPhotosByPlant(loadPhotos());
  const ogImages = [plant1, plant2]
    .map((p) => pickHeroPhoto(photosByPlant.get(p.slug) ?? [], externalPhotosFor(p.slug)))
    .filter((p): p is PlantPhoto | ExternalPhoto => Boolean(p))
    .map((p) => ({ url: absoluteUrl(p.src), width: p.width, height: p.height }));

  return {
    title: buildCompareTitle(plant1, plant2),
    description: buildMetaDescription(plant1, plant2, pair?.note?.keyPoints),
    alternates: {
      canonical: `https://plantatlasworld.com/compare/${canonicalSlug}`,
    },
    ...(pair?.indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: buildCompareTitle(plant1, plant2),
      description: buildMetaDescription(plant1, plant2, pair?.note?.keyPoints),
      type: "article",
      url: `https://plantatlasworld.com/compare/${canonicalSlug}`,
      images: ogImages,
    },
  };
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plants = loadComparePlants() as PlantLike[];
  const parts = slug.split("-vs-");

  if (parts.length !== 2) notFound();

  const [slug1, slug2] = parts;
  const plant1 = plants.find((p) => p.slug === slug1);
  const plant2 = plants.find((p) => p.slug === slug2);

  // 已下线的对比页：永久跳转到其中仍公开的植物页，都不公开时跳到对比列表
  const fallback = plant1 && isShowcasePlant(plant1.slug) ? `/plant/${plant1.slug}` : plant2 && isShowcasePlant(plant2.slug) ? `/plant/${plant2.slug}` : "/compare";
  const known = loadPlants().some((p) => p.slug === slug1 || p.slug === slug2);
  if ((!plant1 || !plant2) && !known) notFound();
  if (!plant1 || !plant2) permanentRedirect(fallback);

  // 只公开有实拍对比或手写要点的对比；反向 URL（b-vs-a）永久跳转到规范 URL
  const pair = findComparePair(publicComparePairs(), slug1, slug2);
  if (!pair) permanentRedirect(fallback);
  if (pair.slug !== slug) permanentRedirect(`/compare/${pair.slug}`);

  return <CompareView plant1={plant1} plant2={plant2} slug={slug} pair={pair} />;
}
