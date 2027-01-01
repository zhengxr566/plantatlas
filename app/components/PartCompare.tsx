import Link from "next/link";
import ExternalPhotoFigure from "@/app/components/ExternalPhotoFigure";
import PartPlaceholder from "@/app/components/PartPlaceholder";
import PhotoFigure from "@/app/components/PhotoFigure";
import TrackLink from "@/app/components/TrackLink";
import { getPart, plantPart } from "@/data/parts";
import { externalPhotosFor } from "@/lib/externalPhotos";
import { getPartTags, type PlantPhoto } from "@/lib/loadPhotos";
import { isShowcasePlant } from "@/lib/showcase";

type PlantName = { slug: string; nameCn: string; nameLatin?: string };

function joinCn(items: string[], fallback = "暂无") {
  return items.length > 0 ? items.join("、") : fallback;
}

export function describePartDifference(
  partSlug: string,
  plantA: PlantName,
  photosA: PlantPhoto[],
  plantB: PlantName,
  photosB: PlantPhoto[],
  // 没有实拍图、但有外部图片可以对比的植物
  withExternal: string[] = []
) {
  const part = getPart(partSlug);
  if (!part) return { shared: [], onlyA: [], onlyB: [], text: "" };

  const lookFor = `比较要点：${part.lookFor}。`;

  // 只有一方或双方都没有照片：不做标签对比，避免误导
  if (photosA.length === 0 || photosB.length === 0) {
    const coveredA = photosA.length > 0 || withExternal.includes(plantA.slug);
    const coveredB = photosB.length > 0 || withExternal.includes(plantB.slug);
    if (coveredA && coveredB) return { shared: [], onlyA: [], onlyB: [], text: lookFor };
    if (coveredA !== coveredB) {
      const missing = coveredA ? plantB : plantA;
      return {
        shared: [],
        onlyA: [],
        onlyB: [],
        text: `暂无${plantPart(missing.nameCn, part.noun)}的照片。${lookFor}`,
      };
    }
    const has = photosA.length > 0 ? plantA : photosB.length > 0 ? plantB : null;
    const missing = has === plantA ? plantB : plantA;
    const text = has
      ? `暂无${missing.nameCn}的${part.noun}实拍图。${lookFor}`
      : `暂无两者的${part.noun}实拍图。${lookFor}`;
    return { shared: [], onlyA: [], onlyB: [], text };
  }

  // 共同和独有的特征标签在下方列表中列出，这里只写比较要点
  const tagsA = getPartTags(photosA, partSlug);
  const tagsB = getPartTags(photosB, partSlug);
  const shared = tagsA.filter((t) => tagsB.includes(t));
  const onlyA = tagsA.filter((t) => !tagsB.includes(t));
  const onlyB = tagsB.filter((t) => !tagsA.includes(t));

  return { shared, onlyA, onlyB, text: lookFor };
}

// 某一部位的左右对比：每侧第一张大图，其余为小图；没有照片的一侧显示占位卡片
export default function PartCompare({
  partSlug,
  plantA,
  photosA,
  plantB,
  photosB,
  pairSlug,
  maxPhotos = 4,
  excludeIds = [],
  headingLevel = "h3",
  preload = false,
  suggestable = false,
}: {
  partSlug: string;
  plantA: PlantName;
  photosA: PlantPhoto[];
  plantB: PlantName;
  photosB: PlantPhoto[];
  // 没有单独部位对比页的组合（读者任选的植物）不传
  pairSlug?: string;
  // 每侧最多显示几张（超出的在部位对比页查看）
  maxPhotos?: number;
  // 已在页面其他位置展示的图片（如首图），这里不再重复
  excludeIds?: string[];
  headingLevel?: "h2" | "h3";
  preload?: boolean;
  suggestable?: boolean;
}) {
  const part = getPart(partSlug);
  if (!part) return null;

  const listA = photosA.filter((p) => p.part === partSlug);
  const listB = photosB.filter((p) => p.part === partSlug);
  const externalOf = (slug: string) => externalPhotosFor(slug).filter((p) => p.part === partSlug);
  const externalA = externalOf(plantA.slug);
  const externalB = externalOf(plantB.slug);
  const { shared, onlyA, onlyB, text } = describePartDifference(
    partSlug,
    plantA,
    listA,
    plantB,
    listB,
    [...externalA, ...externalB].map((p) => p.plant)
  );
  const bothHavePhotos = listA.length > 0 && listB.length > 0;
  const Heading = headingLevel;

  return (
    <section className="part-compare">
      <Heading>
        {plantPart(plantA.nameCn, part.noun)} vs {plantPart(plantB.nameCn, part.noun)}
      </Heading>

      <div className="part-compare-grid">
        {[
          { plant: plantA, list: listA, external: externalA[0] },
          { plant: plantB, list: listB, external: externalB[0] },
        ].map(({ plant, list, external }) => {
          const visible = list.filter((p) => !excludeIds.includes(p.id));
          const [main, ...rest] = visible.slice(0, maxPhotos);
          const hidden = visible.length - Math.min(visible.length, maxPhotos);
          return (
            <div key={plant.slug} className="part-compare-col">
              <div className="part-compare-label">
                {isShowcasePlant(plant.slug) ? (
                  <Link href={`/plant/${plant.slug}`} className="link">
                    {plant.nameCn}
                  </Link>
                ) : (
                  plant.nameCn
                )}
                的{part.noun}
                {list.length > 1 && <span className="meta">（{list.length} 张）</span>}
              </div>

              {main ? (
                <PhotoFigure
                  photo={main}
                  plant={plant}
                  preload={preload}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  suggestable={suggestable}
                />
              ) : list.length > 0 || (external && excludeIds.includes(external.id)) ? (
                <p className="meta">见上方首图</p>
              ) : external ? (
                <ExternalPhotoFigure
                  photo={external}
                  alt={`${plantPart(plant.nameCn, part.noun)}${plant.nameLatin ? `（${plant.nameLatin}）` : ""}`}
                  caption={plantPart(plant.nameCn, part.noun)}
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              ) : (
                <PartPlaceholder partSlug={part.slug} plantName={plant.nameCn} />
              )}

              {rest.length > 0 && (
                <div className="part-compare-more">
                  {rest.map((photo) => (
                    <PhotoFigure
                      key={photo.id}
                      photo={photo}
                      plant={plant}
                      sizes="(max-width: 768px) 50vw, 20vw"
                      showTags={false}
                      suggestable={suggestable}
                    />
                  ))}
                </div>
              )}

              {hidden > 0 && (
                <TrackLink
                  href={
                    bothHavePhotos && pairSlug
                      ? `/compare/${pairSlug}/${partSlug}`
                      : `/plant/${plant.slug}/${partSlug}`
                  }
                  className="link"
                  event="compare_part_click"
                  params={{ pair: pairSlug ?? "custom", part: partSlug, link: "more_photos" }}
                >
                  还有 {hidden} 张 ›
                </TrackLink>
              )}
            </div>
          );
        })}
      </div>

      <p>{text}</p>

      {bothHavePhotos && (
        <ul className="tag-diff">
          <li>
            <strong>共同：</strong>
            {joinCn(shared)}
          </li>
          <li>
            <strong>{plantA.nameCn}独有：</strong>
            {joinCn(onlyA)}
          </li>
          <li>
            <strong>{plantB.nameCn}独有：</strong>
            {joinCn(onlyB)}
          </li>
        </ul>
      )}

      {headingLevel === "h3" && bothHavePhotos && pairSlug && (
        <p>
          <TrackLink
            href={`/compare/${pairSlug}/${partSlug}`}
            className="link"
            event="compare_part_click"
            params={{ pair: pairSlug, part: partSlug, link: "all_photos" }}
          >
            查看{plantA.nameCn}和{plantPart(plantB.nameCn, part.noun)}的区别（全部对比图）›
          </TrackLink>
        </p>
      )}
    </section>
  );
}
