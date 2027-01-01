import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/data/articles";
import { getZhPlant } from "@/data/zh/plants";
import { getPart } from "@/data/parts";
import { buildPhotoAlt, loadPhotos } from "@/lib/loadPhotos";
import { latestPhotos, photoByPlant } from "@/lib/photoPicks";
import { publicComparePairs } from "@/lib/generateComparePairs";
import AtlasLayout from "@/app/components/AtlasLayout";
import JsonLd from "@/app/components/JsonLd";
import PhotoCard from "@/app/components/PhotoCard";
import { siteJsonLd } from "@/lib/structuredData";
import { HOME_ALTERNATES } from "@/lib/ja";
import { loadShowcasePlants } from "@/lib/showcase";
import { externalPhotosFor } from "@/lib/externalPhotos";

export const metadata: Metadata = {
  title: "植物谱系图谱｜实拍照片识别身边的植物",
  description:
    "Plant Atlas World 收录城市中常见的植物，按种整理实拍照片、形态特征、相似种、物候和分布，并按 APG IV 分类系统展示亲缘关系。",
  alternates: {
    canonical: "https://plantatlasworld.com",
    languages: HOME_ALTERNATES,
  },
  openGraph: {
    title: "植物谱系图谱｜实拍照片识别身边的植物",
    description:
      "按种整理城市常见植物的实拍照片、形态特征、相似种和物候，并按 APG IV 展示亲缘关系。",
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
  const comparePairs = publicComparePairs();

  // 首页大图：最新的实拍，每种植物一张
  const heroPhotos = latestPhotos(photos, plants, 4, true);
  const recentPhotos = latestPhotos(photos, plants, 8);
  const plantPhoto = photoByPlant(photos);

  return (
    <AtlasLayout>
      <JsonLd data={siteJsonLd()} />

      <section className={heroPhotos.length > 0 ? "home-hero" : "home-hero home-hero-text-only"}>
        <div className="home-hero-text">
          <h1>植物谱系图谱</h1>
          <p>
            收录公园、街道和庭院中常见的植物。每种植物列出在东京拍摄的各部位照片、形态特征、相似种、物候和分布，
            分类按 APG IV（被子植物），全部植物排列在同一张谱系图中。
          </p>
          <div className="home-hero-actions">
            <a href="#plants" className="home-hero-button home-hero-button-primary">
              植物图鉴
            </a>
            <Link href="/compare" className="home-hero-button">
              相似植物对比
            </Link>
            <Link href="/lineage" className="home-hero-button">
              谱系地图
            </Link>
          </div>
          <p className="home-hero-stats">
            <strong>{plants.length}</strong> 种植物 · <strong>{photos.length}</strong> 张实拍图
          </p>
        </div>

        {heroPhotos.length > 0 && (
          <div className={`home-hero-mosaic home-hero-mosaic-${heroPhotos.length}`}>
            {heroPhotos.map(({ photo, plant }, i) => (
              <Link key={photo.id} href={`/plant/${plant.slug}`} className="home-hero-tile">
                <Image
                  src={photo.src}
                  alt={buildPhotoAlt(photo, plant)}
                  width={photo.width}
                  height={photo.height}
                  sizes={i === 0 ? "(max-width: 768px) 100vw, 360px" : "(max-width: 768px) 33vw, 180px"}
                  preload={i === 0}
                />
                <span className="home-hero-tile-label">
                  {plant.nameCn} · {getPart(photo.part)?.nameCn}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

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

      {comparePairs.length > 0 && (
        <>
          <h2>相似植物对比</h2>
          <p>外形相近的两种植物，同一部位的照片并排比较。</p>
          <ul>
            {comparePairs.slice(0, 12).map((item) => (
              <li key={item.slug}>
                <Link href={`/compare/${item.slug}`} className="link">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          {comparePairs.length > 12 && (
            <p>
              <Link href="/compare" className="link">
                查看全部 {comparePairs.length} 组对比 ›
              </Link>
            </p>
          )}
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
