import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BloomCalendar from "@/app/components/BloomCalendar";
import { BloomCityTable, BloomTable, phenologyName } from "@/app/components/BloomTables";
import BloomTrend from "@/app/components/BloomTrend";
import Breadcrumb from "@/app/components/Breadcrumb";
import { getJaPlant, jaPlantPath, photoAltJa, photoMetaJa } from "@/lib/ja";
import { SITE_URL, pageLanguages } from "@/lib/i18n";
import { loadPhotos } from "@/lib/loadPhotos";
import { loadPlants } from "@/lib/loadPlants";
import { LAST_YEAR, PHENOLOGY_GUIDE, PHENOLOGY_SOURCE, cityNames, cityNormals, extremes, formatDay, getPhenology, lastObserved, meanDay, phenology } from "@/lib/phenology";

const URL = `${SITE_URL}/ja/bloom-calendar`;
const TITLE = "東京の花と紅葉カレンダー｜桜の開花・イチョウの黄葉はいつ？平年日と過去の記録";
const DESCRIPTION =
  `東京の梅・桜・アジサイの開花、イチョウの黄葉、モミジの紅葉はいつ？気象庁の1953〜${LAST_YEAR}年の観測記録から、平年日、最も早い日・遅い日をカレンダーにまとめました。開花が早まった日数や、札幌から鹿児島まで9都市の比較も紹介します。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: pageLanguages({ zh: "/bloom-calendar", ja: "/ja/bloom-calendar", tw: "" }) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "Plant Atlas World", locale: "ja_JP", type: "website" },
};

export default function JaBloomCalendarPage() {
  const photos = loadPhotos();
  const plants = loadPlants();
  const rows = phenology.map((p) => {
    const { first, last } = extremes(p);
    return { id: p.id, name: p.ja.replace(/（.*?）/, ""), event: p.eventJa, kind: p.kind, normal: p.normal, first: first.day, last: last.day };
  });
  const trends = ["004", "013", "001", "005", "009", "014", "015"].map((id) => {
    const p = getPhenology(id);
    return { id, label: phenologyName(id, "ja").replace(/（.*?）/, ""), kind: p.kind, normal: p.normal, years: p.years };
  });
  const sakura = getPhenology("004"), full = getPhenology("005"), ume = getPhenology("001"), ginkgo = getPhenology("013"), fall = getPhenology("014");
  const early = (p: typeof sakura) => meanDay(p, 1953, 1982).mean, late = (p: typeof sakura) => meanDay(p, LAST_YEAR - 29, LAST_YEAR).mean;
  const gap = (p: typeof sakura) => Math.abs(Math.round(late(p) - early(p)));
  const lastApril = Math.max(...sakura.years.filter((y) => y[1] >= 90).map((y) => y[0]));
  const umeEdge = extremes(ume), sakuraEdge = extremes(sakura);
  const city = (id: string, name: string) => formatDay(cityNormals[id][cityNames.indexOf(name)]!);
  const shots = [
    { file: "ginkgo-biloba/leaf-01.jpg", text: `5月16日のイチョウ。平年の発芽日（${formatDay(getPhenology("012").normal)}）から約40日で、葉はすっかり開いています。黄葉まではあと半年ほどです。` },
    { file: "acer-palmatum/leaf-02.jpg", text: `同じ日のイロハモミジ。葉は緑色で、枝には翼のある若い実がついています。紅葉の平年日は${formatDay(getPhenology("015").normal)}です。` },
    { file: "lagerstroemia-indica/leaf-01.jpg", text: "11月15日のサルスベリ。葉の縁から黄色くなり始めています。イチョウの黄葉の平年日より1週間ほど早い時期です。" },
  ];
  return (
    <>
      <Breadcrumb items={[{ name: "植物図鑑", href: "/ja" }, { name: "東京の花と紅葉カレンダー" }]} />
      <h1>東京の花と紅葉カレンダー</h1>
      <p className="plant-intro">
        東京の桜（ソメイヨシノ）の開花は平年{formatDay(sakura.normal)}、満開は{formatDay(full.normal)}です。イチョウは{formatDay(ginkgo.normal)}ごろに黄葉します。
        気象庁が「標本木」で観測してきた1953年からの記録をもとに、東京の{phenology.length}の現象を1年のカレンダーにまとめました。
      </p>
      <BloomCalendar rows={rows} lang="ja" />

      <h2>70年あまりの変化</h2>
      <BloomTrend items={trends} lang="ja" />
      <ul>
        <li><strong>桜の開花は早まっている</strong>：1953〜1982年の平均は{formatDay(early(sakura))}、直近30年の平均は{formatDay(late(sakura))}で、約{gap(sakura)}日早くなりました。4月に入ってから開花したのは、{lastApril}年が最後です。</li>
        <li><strong>イチョウの黄葉は遅くなっている</strong>：同じ期間で比べると、黄葉は約{gap(ginkgo)}日、落葉は約{gap(fall)}日遅くなりました。1953〜1982年には記録のない年があり、黄葉は{meanDay(ginkgo, 1953, 1982).n}年分のデータです。</li>
        <li><strong>年による差が大きいのは梅</strong>：最も早い年と遅い年の差は{umeEdge.last.day - umeEdge.first.day}日。桜は{sakuraEdge.last.day - sakuraEdge.first.day}日です。梅を見に行くときは、その年の開花状況も確かめると安心です。</li>
      </ul>
      <p>気温の上昇や都市化が関係している可能性がありますが、標本木の交代や観測場所の変更も日付に影響します。このデータだけでは、それぞれの影響の大きさはわかりません。</p>

      <h2>東京の開花・紅葉の平年日と記録</h2>
      <p>「平年」は1991〜2020年の平均です。気象庁は2021年から観測の対象をウメ、サクラ、アジサイ、ススキ、イチョウ、カエデに絞ったため、ほかの植物の記録は2020年までです。</p>
      <BloomTable lang="ja" />

      <h2>お花見や紅葉狩りの目安にするには</h2>
      <ul>
        <li><strong>開花日はまだ咲き始め</strong>：桜は5〜6輪咲いた日が「開花」です。満開までは平年で{full.normal - sakura.normal}日かかります。</li>
        <li><strong>イチョウは落葉の前に</strong>：黄葉から落葉までは平年で約{fall.normal - ginkgo.normal}日です。風雨が強いと早く散ります。イチョウ並木の場所は<Link href="/ja/street-trees#ginkgo-biloba" className="link">街路樹マップ</Link>で探せます。</li>
        <li><strong>アジサイは中央の花を見る</strong>：花びらのように見えるのは萼で、観測では中にある小さな「真の花」が咲いた日を開花とします。</li>
        <li><strong>同じ東京でも差がある</strong>：日当たりや品種、樹齢によって、数日から1週間以上ずれることがあります。</li>
      </ul>

      <h2>9都市の平年日の比較</h2>
      <p>
        桜の開花は福岡が{city("004", "福岡")}、東京が{city("004", "東京")}、札幌が{city("004", "札幌")}です。
        秋は札幌が最も早く、イチョウは{city("013", "札幌")}に黄葉します。
      </p>
      <BloomCityTable lang="ja" />

      <h2>写真で見る季節</h2>
      <div className="photo-gallery ja-gallery">
        {shots.map((s) => {
          const photo = photos.find((p) => p.file === s.file);
          const ja = photo && getJaPlant(photo.plant);
          if (!photo || !ja) return null;
          const latin = plants.find((p) => p.slug === photo.plant)?.nameLatin ?? "";
          return (
            <section key={s.file}>
              <figure className="photo-figure">
                <Image src={photo.src} alt={photoAltJa(photo, ja, latin)} width={photo.width} height={photo.height} sizes="(max-width: 768px) 100vw, 50vw" />
                <figcaption><span className="photo-credit">{photoMetaJa(photo)}{photoMetaJa(photo) && " · "}© {photo.author}</span></figcaption>
              </figure>
              <p>{s.text}<Link href={jaPlantPath(photo.plant)} className="link">{ja.name}の見分け方</Link></p>
            </section>
          );
        })}
      </div>

      <h2>データについて</h2>
      <ul>
        <li>
          出典：<a href={PHENOLOGY_SOURCE} className="link" target="_blank" rel="noopener noreferrer">気象庁「生物季節観測の情報」</a>（公共データ利用規約 第1.0版）を加工して作成。観測の基準は<a href={PHENOLOGY_GUIDE} className="link" target="_blank" rel="noopener noreferrer">「生物季節観測指針」</a>によります。
        </li>
        <li>日付は標本木の観測日です。東京のすべての木に当てはまるものではなく、今年の予想でもありません。</li>
        <li>桜の標本木は靖国神社にあるソメイヨシノです。カエデは原則としてイロハモミジ（イロハカエデ）を観測し、札幌などでは近縁の別の種で観測しています。</li>
        <li>ウメとツバキは前年の12月に咲くことがあり、その場合も翌年の開花として数えます。記録のない年もあります。ヤマツツジは{getPhenology("006").years.length}年分、シロツメクサは{getPhenology("052").years.length}年分（{lastObserved(getPhenology("052"))}年まで）です。</li>
        <li>10年ごとの平均は、記録が5年以上ある年代だけを表示しています。</li>
      </ul>
    </>
  );
}
