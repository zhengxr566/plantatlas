import Image from "next/image";
import { loadShowcasePlants } from "@/lib/showcase";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import AtlasLayout from "@/app/components/AtlasLayout";
import { articleMeta } from "@/lib/structuredData";
import Breadcrumb from "@/app/components/Breadcrumb";
import PartCompare from "@/app/components/PartCompare";
import PartPlaceholder from "@/app/components/PartPlaceholder";
import AdSlot from "@/app/components/AdSlot";
import type { Metadata } from "next";
import {
  findComparePair,
  publicComparePairs,
} from "@/lib/generateComparePairs";
import {
  absoluteUrl,
  buildImageObjectJsonLd,
  buildPhotoAlt,
  groupPhotosByPlant,
  loadPhotos,
  type PlantPhoto,
} from "@/lib/loadPhotos";
import { getCorePartSlugs, plantParts } from "@/data/parts";
import { getZhPlant } from "@/data/zh/plants";

type PlantLike = {
  slug: string;
  nameCn: string;
  nameLatin?: string;
  kingdom?: string;
  division?: string;
  className?: string;
  groups?: { name: string }[];
  order?: string;
  family?: string;
  familySlug?: string;
  genus?: string;
  genusSlug?: string;
  leaf?: string;
  flower?: string;
  fruit?: string;
  bark?: string;
  height?: string;
  habit?: string;
  environment?: string;
  distribution?: string;
  usage?: string[] | string;
  tags?: string[] | string;
  description?: string;
  relatives?: string[] | string;
  similar?: string[] | string;
};

function toList(value?: string[] | string): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.filter(Boolean);
  return value
    .split(/[、,，|;；]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function joinCn(items: string[], fallback = "暂无明确数据") {
  return items.length > 0 ? items.join("、") : fallback;
}

function text(value?: string, fallback = "暂未收录明确描述") {
  return value && value.trim().length > 0 ? value : fallback;
}

// 特征标签：去掉分类名（门、纲、目、科、属），这些已在分类位置中列出
function featureTags(p: PlantLike) {
  const taxa = [p.division, p.className, p.order, p.family, p.genus];
  return toList(p.tags).filter((t) => !taxa.includes(t) && !/[门纲目科属]$/.test(t) && t !== "被子植物" && t !== "裸子植物");
}

function getSharedTags(a: PlantLike, b: PlantLike) {
  const tagsA = featureTags(a);
  const tagsB = featureTags(b);
  return tagsA.filter((tag) => tagsB.includes(tag));
}

function getOnlyTags(a: PlantLike, b: PlantLike) {
  const tagsA = featureTags(a);
  const tagsB = featureTags(b);
  return tagsA.filter((tag) => !tagsB.includes(tag));
}

// 优先使用树形照片作为首图，其次叶片，没有实拍图时显示占位卡片
function pickHeroPhoto(photos: PlantPhoto[]) {
  return (
    photos.find((p) => p.part === "habit") ??
    photos.find((p) => p.part === "leaf") ??
    photos[0]
  );
}

function buildCompareTitle(plant1: PlantLike, plant2: PlantLike) {
  return `${plant1.nameCn}与${plant2.nameCn}的区别｜${text(plant1.nameLatin, "")} / ${text(plant2.nameLatin, "")}`;
}

function buildMetaDescription(plant1: PlantLike, plant2: PlantLike) {
  return `${plant1.nameCn}（${text(plant1.family, "")}${text(plant1.genus, "")}）与${plant2.nameCn}（${text(plant2.family, "")}${text(plant2.genus, "")}）的比较：各部位实拍照片、叶片、花、果实、树皮和分类位置。`;
}

// 两种植物最近的共同分类单元，一句话陈述
function buildRelation(plant1: PlantLike, plant2: PlantLike) {
  if (plant1.genus && plant1.genus === plant2.genus) return `同属${plant1.genus}。`;
  if (plant1.family && plant1.family === plant2.family) {
    return `同科（${plant1.family}），分属${text(plant1.genus)}和${text(plant2.genus)}。`;
  }
  if (plant1.order && plant1.order === plant2.order) {
    return `同目（${plant1.order}），分属${text(plant1.family)}和${text(plant2.family)}。`;
  }
  return `分属${text(plant1.order)}${text(plant1.family)}和${text(plant2.order)}${text(plant2.family)}。`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plants = loadShowcasePlants() as PlantLike[];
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
    .map((p) => pickHeroPhoto(photosByPlant.get(p.slug) ?? []))
    .filter((p): p is PlantPhoto => Boolean(p))
    .map((p) => ({ url: absoluteUrl(p.src), width: p.width, height: p.height }));

  return {
    title: buildCompareTitle(plant1, plant2),
    description: buildMetaDescription(plant1, plant2),
    alternates: {
      canonical: `https://plantatlasworld.com/compare/${canonicalSlug}`,
    },
    ...(pair?.indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: buildCompareTitle(plant1, plant2),
      description: buildMetaDescription(plant1, plant2),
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
  const plants = loadShowcasePlants() as PlantLike[];
  const parts = slug.split("-vs-");

  if (parts.length !== 2) notFound();

  const [slug1, slug2] = parts;
  const plant1 = plants.find((p) => p.slug === slug1);
  const plant2 = plants.find((p) => p.slug === slug2);

  if (!plant1 || !plant2) notFound();

  // 只公开有实拍对比或手写要点的对比；反向 URL（b-vs-a）永久跳转到规范 URL
  const pair = findComparePair(publicComparePairs(), slug1, slug2);
  if (!pair) notFound();
  if (pair.slug !== slug) permanentRedirect(`/compare/${pair.slug}`);

  const photosByPlant = groupPhotosByPlant(loadPhotos());
  const photos1 = photosByPlant.get(plant1.slug) ?? [];
  const photos2 = photosByPlant.get(plant2.slug) ?? [];
  const hero1 = pickHeroPhoto(photos1);
  const hero2 = pickHeroPhoto(photos2);
  // 树形首图不在下面重复；首图是叶片等其他部位时，仍在对应部位里并排对比
  const heroIds = [hero1, hero2]
    .filter((p) => p?.part === "habit")
    .map((p) => p!.id);
  const allPhotos = [...photos1, ...photos2];
  // 核心部位始终列出（缺图显示占位）；树形已作为首图，只有还有其他树形照片时才列出
  const coreParts = new Set([
    ...getCorePartSlugs(plant1.division, plant1.className),
    ...getCorePartSlugs(plant2.division, plant2.className),
  ]);
  const shownParts = plantParts
    .map((p) => p.slug)
    .filter((part) => {
      const hasMore = allPhotos.some((p) => p.part === part && !heroIds.includes(p.id));
      return part === "habit" ? hasMore : hasMore || coreParts.has(part);
    });
  const partsWithPhotos = shownParts.filter((part) => allPhotos.some((p) => p.part === part));

  const pageUrl = `https://plantatlasworld.com/compare/${slug}`;

  // 植物页手写的“相似种”说明（任一方向），作为两者区别的要点
  const similarNotes = [
    { from: plant1, to: plant2 },
    { from: plant2, to: plant1 },
  ].flatMap(({ from, to }) =>
    (getZhPlant(from.slug)?.similar ?? [])
      .filter((s) => s.slug === to.slug)
      .map((s) => ({ subject: to.nameCn, versus: from.nameCn, text: s.text }))
  );

  const sharedTags = getSharedTags(plant1, plant2);
  const plant1OnlyTags = getOnlyTags(plant1, plant2);
  const plant2OnlyTags = getOnlyTags(plant2, plant1);

  const relatedPlants = plants
    .filter(
      (p) =>
        p.slug !== plant1.slug &&
        p.slug !== plant2.slug &&
        (p.family === plant1.family ||
          p.family === plant2.family ||
          p.genus === plant1.genus ||
          p.genus === plant2.genus)
    )
    .slice(0, 10);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: buildCompareTitle(plant1, plant2),
    description: buildMetaDescription(plant1, plant2),
    about: [plant1.nameCn, plant2.nameCn],
    mainEntityOfPage: pageUrl,
    ...articleMeta([...allPhotos.map((p) => p.updated), pair?.note?.updated ?? ""]),
    // 页面上展示了两种植物的全部实拍图
    image: [
      ...photos1.map((p) => buildImageObjectJsonLd(p, plant1, pageUrl)),
      ...photos2.map((p) => buildImageObjectJsonLd(p, plant2, pageUrl)),
    ],
  };

  return (
    <AtlasLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumb
        items={[{ name: "首页", href: "/" }, { name: "植物对比", href: "/compare" }, { name: `${plant1.nameCn} vs ${plant2.nameCn}` }]}
      />

      <h1>
        {plant1.nameCn}与{plant2.nameCn}的区别
      </h1>

      <div className="compare-hero">
        <div className="compare-card">
          {hero1 ? (
            <Image
              src={hero1.src}
              alt={buildPhotoAlt(hero1, plant1)}
              width={hero1.width}
              height={hero1.height}
              sizes="(max-width: 768px) 100vw, 45vw"
              preload
            />
          ) : (
            <PartPlaceholder partSlug="habit" plantName={plant1.nameCn} />
          )}

          <h2>
            <Link href={`/plant/${plant1.slug}`} className="link">
              {plant1.nameCn}
            </Link>
          </h2>

          {plant1.nameLatin && <p>{plant1.nameLatin}</p>}
        </div>

        <div className="compare-vs">VS</div>

        <div className="compare-card">
          {hero2 ? (
            <Image
              src={hero2.src}
              alt={buildPhotoAlt(hero2, plant2)}
              width={hero2.width}
              height={hero2.height}
              sizes="(max-width: 768px) 100vw, 45vw"
              preload
            />
          ) : (
            <PartPlaceholder partSlug="habit" plantName={plant2.nameCn} />
          )}

          <h2>
            <Link href={`/plant/${plant2.slug}`} className="link">
              {plant2.nameCn}
            </Link>
          </h2>

          {plant2.nameLatin && <p>{plant2.nameLatin}</p>}
        </div>
      </div>

      {pair?.note && pair.note.keyPoints.length > 0 && (
        <section className="key-points">
          <h2>主要区别</h2>
          <ol>
            {pair.note.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ol>
        </section>
      )}

      {pair?.note?.intro && <p className="compare-intro">{pair.note.intro}</p>}

      {similarNotes.length > 0 && (
        <>
          <h2>主要区别</h2>
          <dl className="plant-keys">
            {similarNotes.map((n) => (
              <div key={n.subject} className="plant-key">
                <dt>{n.subject}（与{n.versus}相比）</dt>
                <dd>{n.text}</dd>
              </div>
            ))}
          </dl>
        </>
      )}

      <h2>各部位照片</h2>
      {shownParts.map((part, i) => (
        <div key={part}>
          <PartCompare
            partSlug={part}
            plantA={plant1}
            photosA={photos1}
            plantB={plant2}
            photosB={photos2}
            pairSlug={slug}
            excludeIds={heroIds}
          />
          {i === 0 && partsWithPhotos.length > 0 && <AdSlot />}
        </div>
      ))}

      <h2>对比表</h2>

      <table className="compare-table">
        <tbody>
          <tr>
            <th scope="row">项目</th>
            <th scope="col">
              <Link href={`/plant/${plant1.slug}`} className="link">
                {plant1.nameCn}
              </Link>
            </th>
            <th scope="col">
              <Link href={`/plant/${plant2.slug}`} className="link">
                {plant2.nameCn}
              </Link>
            </th>
          </tr>
          <tr>
            <td>中文名 / 学名</td>
            <td>
              <Link href={`/plant/${plant1.slug}`} className="link">
                {plant1.nameCn}
              </Link>
              {plant1.nameLatin ? ` / ${plant1.nameLatin}` : ""}
            </td>
            <td>
              <Link href={`/plant/${plant2.slug}`} className="link">
                {plant2.nameCn}
              </Link>
              {plant2.nameLatin ? ` / ${plant2.nameLatin}` : ""}
            </td>
          </tr>
          <tr>
            <td>科 / 属</td>
            <td>
              {plant1.familySlug ? (
                <Link href={`/family/${plant1.familySlug}`} className="link">
                  {text(plant1.family, "-")}
                </Link>
              ) : (
                text(plant1.family, "-")
              )}
              {" / "}
              {plant1.genusSlug ? (
                <Link href={`/genus/${plant1.genusSlug}`} className="link">
                  {text(plant1.genus, "-")}
                </Link>
              ) : (
                text(plant1.genus, "-")
              )}
            </td>
            <td>
              {plant2.familySlug ? (
                <Link href={`/family/${plant2.familySlug}`} className="link">
                  {text(plant2.family, "-")}
                </Link>
              ) : (
                text(plant2.family, "-")
              )}
              {" / "}
              {plant2.genusSlug ? (
                <Link href={`/genus/${plant2.genusSlug}`} className="link">
                  {text(plant2.genus, "-")}
                </Link>
              ) : (
                text(plant2.genus, "-")
              )}
            </td>
          </tr>
          <tr>
            <td>生活型</td>
            <td>{text(plant1.habit, "-")}</td>
            <td>{text(plant2.habit, "-")}</td>
          </tr>
          <tr>
            <td>叶片</td>
            <td>{text(plant1.leaf, "-")}</td>
            <td>{text(plant2.leaf, "-")}</td>
          </tr>
          <tr>
            <td>花</td>
            <td>{text(plant1.flower, "-")}</td>
            <td>{text(plant2.flower, "-")}</td>
          </tr>
          <tr>
            <td>果实 / 种子</td>
            <td>{text(plant1.fruit, "-")}</td>
            <td>{text(plant2.fruit, "-")}</td>
          </tr>
          <tr>
            <td>树皮</td>
            <td>{text(plant1.bark, "-")}</td>
            <td>{text(plant2.bark, "-")}</td>
          </tr>
          <tr>
            <td>生态环境</td>
            <td>{text(plant1.environment, "-")}</td>
            <td>{text(plant2.environment, "-")}</td>
          </tr>
          <tr>
            <td>常见用途</td>
            <td>{joinCn(toList(plant1.usage), "-")}</td>
            <td>{joinCn(toList(plant2.usage), "-")}</td>
          </tr>
        </tbody>
      </table>

      <h2>分类位置</h2>
      <p>{buildRelation(plant1, plant2)}</p>

      <div className="compare-lineage-grid">
        <section className="compare-lineage-card">
          <h3>
            <Link href={`/plant/${plant1.slug}`} className="link">
              {plant1.nameCn}
            </Link>
            的谱系位置
          </h3>
          <p>
            {text(plant1.kingdom)} › {text(plant1.division)} ›{" "}
            {text(plant1.groups?.map((g) => g.name).join(" › ") || plant1.className)} ›{" "}
            {text(plant1.order)} ›{" "}
            {plant1.familySlug ? (
              <Link href={`/family/${plant1.familySlug}`} className="link">
                {text(plant1.family)}
              </Link>
            ) : (
              text(plant1.family)
            )}{" "}
            ›{" "}
            {plant1.genusSlug ? (
              <Link href={`/genus/${plant1.genusSlug}`} className="link">
                {text(plant1.genus)}
              </Link>
            ) : (
              text(plant1.genus)
            )}
          </p>
        </section>

        <section className="compare-lineage-card">
          <h3>
            <Link href={`/plant/${plant2.slug}`} className="link">
              {plant2.nameCn}
            </Link>
            的谱系位置
          </h3>
          <p>
            {text(plant2.kingdom)} › {text(plant2.division)} ›{" "}
            {text(plant2.groups?.map((g) => g.name).join(" › ") || plant2.className)} ›{" "}
            {text(plant2.order)} ›{" "}
            {plant2.familySlug ? (
              <Link href={`/family/${plant2.familySlug}`} className="link">
                {text(plant2.family)}
              </Link>
            ) : (
              text(plant2.family)
            )}{" "}
            ›{" "}
            {plant2.genusSlug ? (
              <Link href={`/genus/${plant2.genusSlug}`} className="link">
                {text(plant2.genus)}
              </Link>
            ) : (
              text(plant2.genus)
            )}
          </p>
        </section>
      </div>

      {(sharedTags.length > 0 || plant1OnlyTags.length > 0 || plant2OnlyTags.length > 0) && (
        <>
          <h2>特征标签</h2>
          <table className="compare-table">
            <tbody>
              <tr>
                <td>共同</td>
                <td colSpan={2}>{joinCn(sharedTags, "-")}</td>
              </tr>
              <tr>
                <td>仅{plant1.nameCn}</td>
                <td colSpan={2}>{joinCn(plant1OnlyTags, "-")}</td>
              </tr>
              <tr>
                <td>仅{plant2.nameCn}</td>
                <td colSpan={2}>{joinCn(plant2OnlyTags, "-")}</td>
              </tr>
            </tbody>
          </table>
        </>
      )}

      <AdSlot />

      <h2>相关植物</h2>
      <ul className="dense-list">
        <li>
          <Link href={`/plant/${plant1.slug}`} className="link">
            {plant1.nameCn}
          </Link>
        </li>

        <li>
          <Link href={`/plant/${plant2.slug}`} className="link">
            {plant2.nameCn}
          </Link>
        </li>

        {relatedPlants.map((p) => (
          <li key={p.slug}>
            <Link href={`/plant/${p.slug}`} className="link">
              {p.nameCn}
            </Link>
            <span className="meta">
              {" "}· {text(p.family, "未知科")} · {text(p.genus, "未知属")}
            </span>
          </li>
        ))}
      </ul>
    </AtlasLayout>
  );
}