import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/data/articles";
import { getZhPlant } from "@/data/zh/plants";
import { getPart } from "@/data/parts";
import { loadPhotos } from "@/lib/loadPhotos";
import { latestPhotos, photoByPlant } from "@/lib/photoPicks";
import { featuredComparePairs, findComparePair } from "@/lib/generateComparePairs";
import ComparePicker from "@/app/(zh)/compare/_components/ComparePicker";
import AtlasLayout from "@/app/components/AtlasLayout";
import JsonLd from "@/app/components/JsonLd";
import PairCard from "@/app/components/PairCard";
import PhotoCard from "@/app/components/PhotoCard";
import { siteJsonLd } from "@/lib/structuredData";
import { HOME_ALTERNATES } from "@/lib/ja";
import { loadShowcasePlants } from "@/lib/showcase";
import { externalPhotosFor } from "@/lib/externalPhotos";

export const metadata: Metadata = {
  title: "植物谱系图谱｜相似植物对比与实拍图鉴",
  description:
    "把相似植物同一部位的照片并排比较，说明怎么区分；并收录城市常见植物的实拍照片、形态特征、物候和分布，按 APG IV 展示亲缘关系。",
  alternates: {
    canonical: "https://plantatlasworld.com",
    languages: HOME_ALTERNATES,
  },
  openGraph: {
    title: "植物谱系图谱｜相似植物对比与实拍图鉴",
    description:
      "把相似植物同一部位的照片并排比较，说明怎么区分；并收录城市常见植物的实拍照片和形态特征。",
    url: "https://plantatlasworld.com",
    siteName: "Plant Atlas World",
    type: "website",
  },
};

// 没有实拍图的植物，卡片用外部图片：优先树形，其次叶、花
function cardExternal(slug: string) {
  const list = externalPhotosFor(slug);
  return ["habit", "leaf", "flower"].map((part) => list.find((p) => p.part === part)).find(Boolean) ?? list[0];
}

export default function Home() {
  const plants = loadShowcasePlants();
  const photos = loadPhotos();
  const comparePairs = featuredComparePairs();

  // 首屏大图：苞片尖与凹缺，照片上一看就能分清的一组
  const heroPair = findComparePair(comparePairs, "cornus-kousa", "cornus-florida");
  const recentPhotos = latestPhotos(photos, plants, 8);
  const plantPhoto = photoByPlant(photos);

  return (
    <AtlasLayout wide>
      <JsonLd data={siteJsonLd()} />

      <section className="home-hero">
        <div className="home-hero-text">
          <h1>
            <span>相似植物，</span>
            <span>一眼看出区别</span>
          </h1>
          <p>
            圆柏还是龙柏，桂花还是女贞？把两种植物同一部位的照片并排放在一起，逐项说明怎么区分。
            图鉴部分收录城市中常见的植物，附实拍照片、形态特征、物候和分布，并按 APG IV 排成一张谱系图。
          </p>
          <div className="home-hero-actions">
            <Link href="/compare" className="home-hero-button home-hero-button-primary">
              查看全部 {comparePairs.length} 组对比
            </Link>
            <a href="#pick" className="home-hero-button">
              任选两种植物
            </a>
          </div>
          <p className="home-hero-stats">
            <strong>{comparePairs.length}</strong> 组对比 · <strong>{plants.length}</strong> 种植物 ·{" "}
            <strong>{photos.length}</strong> 张实拍图
          </p>
        </div>
        {heroPair && <PairCard pair={heroPair} part="flower" large preload />}
      </section>

      <h2>常被认错的植物</h2>
      <div className="pair-grid">
        {comparePairs
          .filter((p) => p !== heroPair)
          .slice(0, 6)
          .map((pair) => (
            <PairCard key={pair.slug} pair={pair} />
          ))}
      </div>

      <h2 id="pick">任选两种植物对比</h2>
      <p>输入名称，或按科、属、生长类型筛选。</p>
      <ComparePicker />

      <h2 id="plants">植物图鉴</h2>
      <p>
        每种植物页包括各部位图片、形态特征、相似种、物候和分布。
      </p>
      <div className="photo-card-grid">
        {plants.map((plant) => {
          const zh = getZhPlant(plant.slug);
          return (
            <PhotoCard
              key={plant.slug}
              href={`/plant/${plant.slug}`}
              title={plant.nameCn}
              subtitle={zh?.points[0] ? `${zh.points[0].label}：${zh.points[0].text.split("。")[0]}` : `${plant.nameLatin} · ${plant.family}`}
              photo={plantPhoto.get(plant.slug)}
              externalPhoto={cardExternal(plant.slug)}
              plant={plant}
            />
          );
        })}
      </div>

      {recentPhotos.length > 0 && (
        <>
          <h2>最新实拍</h2>
          <p>照片按叶片、花、果实、树皮、树形等部位分类。</p>
          <div className="photo-card-grid">
            {recentPhotos.map(({ photo, plant }) => (
              <PhotoCard
                key={photo.id}
                href={`/plant/${plant.slug}/${photo.part}`}
                title={plant.nameCn}
                subtitle={photo.tags.slice(0, 2).join("、") || plant.nameLatin}
                badge={getPart(photo.part)?.nameCn}
                photo={photo}
                plant={plant}
              />
            ))}
          </div>
        </>
      )}

      <h2>谱系文章</h2>
      <ul>
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/articles/${a.slug}`} className="link">
              {a.title}
            </Link>
          </li>
        ))}
      </ul>

      <h2>关于本站</h2>
      <p>
        实拍照片均由站长在东京拍摄；本站尚未拍到的植物或部位使用 Wikimedia Commons 的授权图片，并注明作者和许可。详见
        <Link href="/about" className="link">
          关于本站
        </Link>
        。本站也有
        <Link href="/ja" hrefLang="ja" lang="ja" className="link">
          日本語版
        </Link>
        和
        <Link href="/zh-tw" hrefLang="zh-TW" lang="zh-Hant-TW" className="link">
          繁體中文版
        </Link>
        。
      </p>
    </AtlasLayout>
  );
}
