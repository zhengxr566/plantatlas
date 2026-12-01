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

export const metadata: Metadata = {
  title: "植物谱系图谱｜实拍照片识别身边的植物",
  description:
    "Plant Atlas World 用在公园和街头实地拍摄的照片，逐种讲解身边常见植物的识别要点、相似植物的区别和四季看点，并按现代分类（APG IV）展示植物之间的亲缘关系。",
  alternates: {
    canonical: "https://plantatlasworld.com",
    languages: HOME_ALTERNATES,
  },
  openGraph: {
    title: "植物谱系图谱｜实拍照片识别身边的植物",
    description:
      "用实拍照片逐种讲解身边常见植物的识别要点和相似植物的区别，并按现代分类（APG IV）展示亲缘关系。",
    url: "https://plantatlasworld.com",
    siteName: "Plant Atlas World",
    type: "website",
  },
};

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
            公园、街道和庭院里常见的植物，该看叶子、花、果实还是树皮才能认出来？和长得很像的植物差在哪里？
            本站用在东京实地拍摄的照片，逐种写下识别要点、相似植物的区别和四季看点，
            并按现代植物分类（被子植物采用 APG IV）把它们放进同一张谱系图里。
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
            <strong>{plants.length}</strong> 种植物 · <strong>{photos.length}</strong> 张实拍图，持续增加中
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
        每种植物都有实拍照片和逐条写成的识别要点。点进去可以看到它和相似植物的区别、
        一年四季的变化，以及在哪里能看到它。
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
              plant={plant}
            />
          );
        })}
      </div>

      {recentPhotos.length > 0 && (
        <>
          <h2>最新实拍</h2>
          <p>照片按叶片、花、果实、树皮、树形等部位整理，点击可以查看同一部位的全部照片。</p>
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
          <p>把容易混淆的两种植物的同一部位照片并排放在一起，逐项对比叶片、花、果实和树皮。</p>
          <ul>
            {comparePairs.map((item) => (
              <li key={item.slug}>
                <Link href={`/compare/${item.slug}`} className="link">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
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
        所有照片都由站长在东京的公园和街头实地拍摄，植物介绍逐种撰写，没有使用来源不明的网络图片。
        新的植物会在拍到照片、整理好内容后再加入。详见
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
