import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import StreetTreeMap, { type StreetTreeOption } from "@/app/components/StreetTreeMap";
import StreetTreeTable from "@/app/components/StreetTreeTable";
import { SITE_URL, pageLanguages } from "@/lib/i18n";
import { getJaPlant, jaPlantPath, photoAltJa, photoMetaJa } from "@/lib/ja";
import { loadPhotos } from "@/lib/loadPhotos";
import { loadPlants } from "@/lib/loadPlants";
import { STREET_TREE_SOURCE, allStreetTrees, fmt, getStreetTree, percent, shownStreetTrees, streetTrees } from "@/lib/streetTrees";

const URL = `${SITE_URL}/ja/street-trees`;
const TITLE = `東京の街路樹マップ｜イチョウやサクラなど${streetTrees.length}種はどの通りに多い？`;
const DESCRIPTION =
  `東京都のオープンデータから、都道の街路樹約22万本を1本ずつ地図に表示。イチョウ、ハナミズキ、ケヤキ、サクラ、クスノキなど${streetTrees.length}種を、樹種や通りごとに探せます。本数の多い通り、樹高・幹周の集計も紹介します。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: pageLanguages({ zh: "/street-trees", ja: "/ja/street-trees", tw: "" }) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "Plant Atlas World", locale: "ja_JP", type: "website" },
};

const KEYS: Record<string, { photo: string; text: string }> = {
  "ginkgo-biloba": { photo: "ginkgo-biloba/leaf-01.jpg", text: "葉は扇形で、葉脈が二又に分かれ、中央の太い葉脈がない。冬は、枝に並ぶこぶのような短枝が目印。" },
  "cornus-florida": { photo: "cornus-florida/habit-01.jpg", text: "4種の中で最も背が低い。葉は対生で、側脈が弧を描いて葉先に向かう。冬は枝先の玉ねぎ形の花芽でわかる。" },
  "acer-buergerianum": { photo: "acer-buergerianum/habit-01.jpg", text: "葉は対生で、先が浅く3つに分かれる。樹皮が短冊状にはがれるので、冬でも見分けやすい。" },
  "zelkova-serrata": { photo: "zelkova-serrata/leaf-01.jpg", text: "枝が上に広がり、ほうきを逆さにしたような樹形になる。葉は互生で、ギザギザが弧を描くようにそろう。" },
};

const NAMED = Object.keys(KEYS);
const GROUP_NOTES: Record<string, string> = {
  sakura: "データでは「サクラ」とだけ書かれ、品種の記載がありません。ソメイヨシノなど複数の種類を含む可能性があります。シダレザクラは別に集計しています。",
  platanus: "データの「スズカケノキ」と「プラタナス」を合わせたものです。モミジバスズカケノキなどとの区別はありません。",
  "evergreen-dogwood": "データの「ジョウリョクヤマボウシ」と「常緑ヤマボウシ」を合わせたものです。具体的な種の記載はありません。",
};

export default function JaStreetTreesPage() {
  const photos = loadPhotos();
  const plants = loadPlants();
  const withPhotos = new Set(photos.map((p) => p.plant));
  const options: StreetTreeOption[] = streetTrees.map((s) => ({
    slug: s.slug, name: s.ja, sub: "", latin: s.latin, total: s.total,
    ...(getJaPlant(s.slug) && withPhotos.has(s.slug) ? { href: jaPlantPath(s.slug) } : {}),
    ...(GROUP_NOTES[s.slug] ? { note: GROUP_NOTES[s.slug] } : s.merged ? { note: `合わせて集計：${s.merged.join("、")}` } : {}),
  }));
  const g = getStreetTree("ginkgo-biloba")!, a = getStreetTree("acer-buergerianum")!, z = getStreetTree("zelkova-serrata")!;
  const p = getStreetTree("platanus")!, k = getStreetTree("sakura")!;
  const top5 = streetTrees.slice(0, 5);
  return (
    <>
      <Breadcrumb items={[{ name: "植物図鑑", href: "/ja" }, { name: "東京の街路樹マップ" }]} />
      <h1>東京の街路樹マップ</h1>
      <p className="plant-intro">
        東京都が管理する道路（都道）の街路樹は、1本ごとの位置が公開されています。このページでは、そのうち{streetTrees.length}種、{fmt(shownStreetTrees)}本を地図に表示しています。
        樹種を選び、通りの名前を押すと場所がわかります。拡大して点を押すと、1本ごとの樹高と幹周も見られます。
      </p>
      <StreetTreeMap options={options} lang="ja" />

      <h2>データからわかること</h2>
      <ul>
        <li><strong>上位5種で約4割</strong>：{top5.map((s) => s.ja).join("、")}で全体の{percent(top5.reduce((n, s) => n + s.total, 0), allStreetTrees)}%を占めます。</li>
        <li><strong>スズカケノキ（プラタナス）はほとんどが23区</strong>：{percent(p.total - p.tama, p.total)}%が23区にあります。イチョウは{percent(g.total - g.tama, g.total)}%が23区で、最も多いのは文京区（{fmt(g.wards[0].n)}本）。ハナミズキ、トウカエデ、ケヤキは{percent(a.tama, a.total)}%前後が多摩地域です。</li>
        <li><strong>トウカエデは明治通りに集中</strong>：明治通りだけで{fmt(a.roads[0].n)}本あり、トウカエデ全体の{percent(a.roads[0].n, a.total)}%を占めます。</li>
        <li><strong>太い木はケヤキが最多</strong>：幹周2m以上の木は、ケヤキが{fmt(z.thick)}本、サクラが{fmt(k.thick)}本、イチョウが{fmt(g.thick)}本です。</li>
      </ul>

      <h2>街路樹{streetTrees.length}種の本数</h2>
      <p>本数の多い順です。樹種名を押すと、上の地図に表示します。</p>
      <StreetTreeTable lang="ja" />

      <h2>身近な街路樹4種の見分け方</h2>
      <div className="photo-gallery ja-gallery">
        {NAMED.map((slug) => {
          const name = getStreetTree(slug)!.ja;
          const photo = photos.find((p) => p.file === KEYS[slug].photo);
          const ja = getJaPlant(slug);
          const latin = plants.find((p) => p.slug === slug)?.nameLatin ?? "";
          return (
            <section key={slug}>
              <h3>{name}</h3>
              {photo && ja && (
                <figure className="photo-figure">
                  <Image src={photo.src} alt={photoAltJa(photo, ja, latin)} width={photo.width} height={photo.height} sizes="(max-width: 768px) 100vw, 50vw" />
                  <figcaption><span className="photo-credit">{photoMetaJa(photo)}{photoMetaJa(photo) && " · "}© {photo.author}</span></figcaption>
                </figure>
              )}
              <p>{KEYS[slug].text}<Link href={jaPlantPath(slug)} className="link">{name}の詳しい見分け方</Link></p>
            </section>
          );
        })}
      </div>

      <h2>データについて</h2>
      <ul>
        <li>
          出典：東京都建設局
          <a href={STREET_TREE_SOURCE} className="link" target="_blank" rel="noopener noreferrer">「都道の街路樹」</a>
          （<a href="https://creativecommons.org/licenses/by/4.0/deed.ja" className="link" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>）。23区と多摩地域のデータを合わせ、当サイトで集計・加工しました。
        </li>
        <li>元のデータは{fmt(allStreetTrees)}本です。種を特定でき、20本以上ある樹種だけを載せています。同じ種の別名や品種は合わせて集計し、学名は当サイトで対応させました。</li>
        <li>東京都が管理する道路だけのデータです。国道、区市町村道、公園の木は含まないため、東京全体の本数ではありません。</li>
        <li>調査は令和2〜6年度で、地域によって年度が違います。その後に植え替えや伐採があった木も表示されることがあります。</li>
        <li>樹高32m超、幹周450cm超の値は入力の誤りとみなし、「記録なし」としています。幹周の記録が半数に満たない樹種は、中央値を載せていません。</li>
        <li>地図：OpenStreetMap。</li>
      </ul>
    </>
  );
}
