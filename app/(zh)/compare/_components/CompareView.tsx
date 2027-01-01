import Image from "next/image";
import Link from "next/link";
import AtlasLayout from "@/app/components/AtlasLayout";
import AdSlot from "@/app/components/AdSlot";
import Breadcrumb from "@/app/components/Breadcrumb";
import ComparePicker from "@/app/(zh)/compare/_components/ComparePicker";
import { ExternalCredit } from "@/app/components/ExternalPhotoFigure";
import PartCompare from "@/app/components/PartCompare";
import PartPlaceholder from "@/app/components/PartPlaceholder";
import { getCorePartSlugs, plantParts } from "@/data/parts";
import { getZhPlant } from "@/data/zh/plants";
import { externalPhotosFor, type ExternalPhoto } from "@/lib/externalPhotos";
import type { ComparePair } from "@/lib/generateComparePairs";
import {
  buildImageObjectJsonLd,
  buildPhotoAlt,
  groupPhotosByPlant,
  loadPhotos,
  type PlantPhoto,
} from "@/lib/loadPhotos";
import { isShowcasePlant, loadShowcasePlants } from "@/lib/showcase";
import { articleMeta } from "@/lib/structuredData";

export type PlantLike = {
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

// 优先使用树形照片作为首图，其次叶片；同一部位没有实拍图时用外部授权图片
export function pickHeroPhoto(photos: PlantPhoto[], externals: ExternalPhoto[]): PlantPhoto | ExternalPhoto | undefined {
  const all = [...photos, ...externals];
  return all.find((p) => p.part === "habit") ?? all.find((p) => p.part === "leaf") ?? all[0];
}

function isExternal(photo: PlantPhoto | ExternalPhoto): photo is ExternalPhoto {
  return "sourceUrl" in photo;
}

// 只用于对比的植物没有植物页，只显示名称
function PlantLink({ plant }: { plant: PlantLike }) {
  return isShowcasePlant(plant.slug) ? (
    <Link href={`/plant/${plant.slug}`} className="link">
      {plant.nameCn}
    </Link>
  ) : (
    <>{plant.nameCn}</>
  );
}

// 科、属下没有公开植物时没有对应页面
function TaxonLink({ kind, slug, name }: { kind: "family" | "genus"; slug?: string; name: string }) {
  const key = kind === "family" ? "familySlug" : "genusSlug";
  return slug && loadShowcasePlants().some((p) => p[key] === slug) ? (
    <Link href={`/${kind}/${slug}`} className="link">
      {name}
    </Link>
  ) : (
    <>{name}</>
  );
}

function HeroCard({ plant, photo }: { plant: PlantLike; photo?: PlantPhoto | ExternalPhoto }) {
  return (
    <div className="compare-card">
      {photo ? (
        <Image
          src={photo.src}
          alt={isExternal(photo) ? `${plant.nameCn}（${text(plant.nameLatin, "")}）` : buildPhotoAlt(photo, plant)}
          width={photo.width}
          height={photo.height}
          sizes="(max-width: 768px) 100vw, 45vw"
          preload
        />
      ) : (
        <PartPlaceholder partSlug="habit" plantName={plant.nameCn} />
      )}

      <h2>
        <PlantLink plant={plant} />
      </h2>

      {plant.nameLatin && <p className="latin">{plant.nameLatin}</p>}
      {photo && isExternal(photo) && (
        <p className="compare-credit">
          <ExternalCredit photo={photo} />
        </p>
      )}
    </div>
  );
}

export function buildCompareTitle(plant1: PlantLike, plant2: PlantLike) {
  return `${plant1.nameCn}与${plant2.nameCn}的区别｜${text(plant1.nameLatin, "")} / ${text(plant2.nameLatin, "")}`;
}

export function buildMetaDescription(plant1: PlantLike, plant2: PlantLike, keyPoints: string[] = []) {
  if (keyPoints.length > 0) {
    return `${plant1.nameCn}和${plant2.nameCn}怎么区分：${keyPoints.join("")}`.slice(0, 150);
  }
  return `${plant1.nameCn}（${text(plant1.family, "")}${text(plant1.genus, "")}）与${plant2.nameCn}（${text(plant2.family, "")}${text(plant2.genus, "")}）的比较：各部位照片、叶片、花、果实、树皮和分类位置。`;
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

// 一组对比的正文。pair 为空时是读者任选的两种植物：不放广告和结构化数据，也没有部位对比页。
export default function CompareView({
  plant1,
  plant2,
  slug,
  pair,
}: {
  plant1: PlantLike;
  plant2: PlantLike;
  slug: string;
  pair?: ComparePair;
}) {
  const photosByPlant = groupPhotosByPlant(loadPhotos());
  const photos1 = photosByPlant.get(plant1.slug) ?? [];
  const photos2 = photosByPlant.get(plant2.slug) ?? [];
  const externals1 = externalPhotosFor(plant1.slug);
  const externals2 = externalPhotosFor(plant2.slug);
  const hero1 = pickHeroPhoto(photos1, externals1);
  const hero2 = pickHeroPhoto(photos2, externals2);
  // 树形首图不在下面重复；首图是叶片等其他部位时，仍在对应部位里并排对比
  const heroIds = [hero1, hero2]
    .filter((p) => p?.part === "habit")
    .map((p) => p!.id);
  const allPhotos = [...photos1, ...photos2];
  const pagePhotos = [...allPhotos, ...externals1, ...externals2];
  // 至少一方有照片的部位才列出；树形已作为首图，只有还有其他树形照片时才列出
  const coreParts = new Set([
    ...getCorePartSlugs(plant1.division, plant1.className),
    ...getCorePartSlugs(plant2.division, plant2.className),
  ]);
  const shownParts = plantParts
    .map((p) => p.slug)
    .filter((part) => {
      if (part !== "habit" && coreParts.has(part)) return pagePhotos.some((p) => p.part === part);
      return pagePhotos.some((p) => p.part === part && !heroIds.includes(p.id));
    });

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

  const relatedPlants = (loadShowcasePlants() as PlantLike[])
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
    description: buildMetaDescription(plant1, plant2, pair?.note?.keyPoints),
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
    <AtlasLayout wide>
      {pair && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <Breadcrumb
        items={[{ name: "首页", href: "/" }, { name: "植物对比", href: "/compare" }, { name: `${plant1.nameCn} vs ${plant2.nameCn}` }]}
      />

      <h1>
        {plant1.nameCn}与{plant2.nameCn}的区别
      </h1>

      <div className="compare-hero">
        <HeroCard plant={plant1} photo={hero1} />
        <div className="compare-vs" aria-hidden="true">vs</div>
        <HeroCard plant={plant2} photo={hero2} />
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

      {!pair?.note?.keyPoints.length && similarNotes.length > 0 && (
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
            pairSlug={pair ? slug : undefined}
            excludeIds={heroIds}
          />
          {pair && i === 0 && <AdSlot />}
        </div>
      ))}

      <h2>对比表</h2>

      <table className="compare-table">
        <tbody>
          <tr>
            <th scope="row">项目</th>
            <th scope="col">
              <PlantLink plant={plant1} />
            </th>
            <th scope="col">
              <PlantLink plant={plant2} />
            </th>
          </tr>
          <tr>
            <td>中文名 / 学名</td>
            <td>
              <PlantLink plant={plant1} />
              {plant1.nameLatin ? ` / ${plant1.nameLatin}` : ""}
            </td>
            <td>
              <PlantLink plant={plant2} />
              {plant2.nameLatin ? ` / ${plant2.nameLatin}` : ""}
            </td>
          </tr>
          <tr>
            <td>科 / 属</td>
            <td>
              <TaxonLink kind="family" slug={plant1.familySlug} name={text(plant1.family, "-")} />
              {" / "}
              <TaxonLink kind="genus" slug={plant1.genusSlug} name={text(plant1.genus, "-")} />
            </td>
            <td>
              <TaxonLink kind="family" slug={plant2.familySlug} name={text(plant2.family, "-")} />
              {" / "}
              <TaxonLink kind="genus" slug={plant2.genusSlug} name={text(plant2.genus, "-")} />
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
            <PlantLink plant={plant1} />
            的谱系位置
          </h3>
          <p>
            {text(plant1.kingdom)} › {text(plant1.division)} ›{" "}
            {text(plant1.groups?.map((g) => g.name).join(" › ") || plant1.className)} ›{" "}
            {text(plant1.order)} ›{" "}
            <TaxonLink kind="family" slug={plant1.familySlug} name={text(plant1.family)} />{" "}
            ›{" "}
            <TaxonLink kind="genus" slug={plant1.genusSlug} name={text(plant1.genus)} />
          </p>
        </section>

        <section className="compare-lineage-card">
          <h3>
            <PlantLink plant={plant2} />
            的谱系位置
          </h3>
          <p>
            {text(plant2.kingdom)} › {text(plant2.division)} ›{" "}
            {text(plant2.groups?.map((g) => g.name).join(" › ") || plant2.className)} ›{" "}
            {text(plant2.order)} ›{" "}
            <TaxonLink kind="family" slug={plant2.familySlug} name={text(plant2.family)} />{" "}
            ›{" "}
            <TaxonLink kind="genus" slug={plant2.genusSlug} name={text(plant2.genus)} />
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

      {pair && <AdSlot />}

      <h2>对比其他植物</h2>
      <ComparePicker a={pair ? undefined : plant1.slug} b={pair ? undefined : plant2.slug} />

      <h2>相关植物</h2>
      <ul className="dense-list">
        {[plant1, plant2]
          .filter((p) => isShowcasePlant(p.slug))
          .map((p) => (
            <li key={p.slug}>
              <PlantLink plant={p} />
            </li>
          ))}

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
