import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";
import AtlasLayout from "@/app/components/AtlasLayout";
import BloomCalendar from "@/app/components/BloomCalendar";
import { BloomCityTable, BloomTable, phenologyName } from "@/app/components/BloomTables";
import BloomTrend from "@/app/components/BloomTrend";
import Breadcrumb from "@/app/components/Breadcrumb";
import { SITE_URL, pageLanguages } from "@/lib/i18n";
import { LAST_YEAR, PHENOLOGY_GUIDE, PHENOLOGY_SOURCE, cityNames, cityNormals, extremes, formatDay, getPhenology, lastObserved, meanDay, phenology } from "@/lib/phenology";

const URL = `${SITE_URL}/bloom-calendar`;
const TITLE = "东京花期与红叶日历：樱花、银杏、枫叶每年什么时候｜Plant Atlas World";
const DESCRIPTION =
  `东京的梅花、樱花、绣球什么时候开，银杏和枫叶什么时候变色？用气象厅 1953～${LAST_YEAR} 年的观测记录整理出平年、最早和最晚日期，并比较历年变化和日本九个城市。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: pageLanguages({ zh: "/bloom-calendar", ja: "/ja/bloom-calendar", tw: "" }) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "Plant Atlas World", locale: "zh_CN", type: "website" },
};

export default function BloomCalendarPage() {
  const rows = phenology.map((p) => {
    const { first, last } = extremes(p);
    return { id: p.id, name: p.zh, event: p.eventZh, kind: p.kind, normal: p.normal, first: first.day, last: last.day };
  });
  const trends = ["004", "013", "001", "005", "009", "014", "015"].map((id) => {
    const p = getPhenology(id);
    return { id, label: phenologyName(id, "zh").replace(/（.*?）/, ""), kind: p.kind, normal: p.normal, years: p.years };
  });
  const sakura = getPhenology("004"), full = getPhenology("005"), ume = getPhenology("001"), ginkgo = getPhenology("013"), fall = getPhenology("014");
  const early = (p: typeof sakura) => meanDay(p, 1953, 1982).mean, late = (p: typeof sakura) => meanDay(p, LAST_YEAR - 29, LAST_YEAR).mean;
  const gap = (p: typeof sakura) => Math.abs(Math.round(late(p) - early(p)));
  const lastApril = Math.max(...sakura.years.filter((y) => y[1] >= 90).map((y) => y[0]));
  const umeEdge = extremes(ume), sakuraEdge = extremes(sakura);
  const city = (id: string, name: string) => formatDay(cityNormals[id][cityNames.indexOf(name)]!);
  return (
    <AtlasLayout>
      <Breadcrumb items={[{ name: "首页", href: "/" }, { name: "东京花期与红叶日历" }]} />
      <h1>东京花期与红叶日历</h1>
      <p>
        东京的樱花平年在 {formatDay(sakura.normal)}开花，约一周后盛开；银杏在 {formatDay(ginkgo.normal)}前后变黄。
        日本气象厅每年观察固定的“标本木”，记下开花、变色和落叶的日期。这里整理了东京 1953 年以来的记录，共 {phenology.length} 个现象。
      </p>
      <BloomCalendar rows={rows} lang="zh" />

      <h2>七十多年来的变化</h2>
      <BloomTrend items={trends} lang="zh" />
      <ul>
        <li><strong>樱花开得更早</strong>：1953～1982 年平均 {formatDay(early(sakura))}开花，最近 30 年平均 {formatDay(late(sakura))}，早了约 {gap(sakura)} 天。上一次到 4 月才开花是 {lastApril} 年。</li>
        <li><strong>银杏黄得更晚</strong>：同样两段时间相比，变黄晚了约 {gap(ginkgo)} 天，落叶晚了约 {gap(fall)} 天。1953～1982 年有几年没有记录，变黄只有 {meanDay(ginkgo, 1953, 1982).n} 年的数据。</li>
        <li><strong>梅花最难预测</strong>：最早和最晚相差 {umeEdge.last.day - umeEdge.first.day} 天，樱花只差 {sakuraEdge.last.day - sakuraEdge.first.day} 天。看梅花更需要查当年的情况。</li>
      </ul>
      <p>日期变化可能与气温升高和城市变暖有关，但标本木更换、观测地点改变也会影响结果，单凭这些数据不能分清各有多少作用。</p>

      <h2>东京各种植物的日期</h2>
      <p>“平年”是 1991～2020 年的平均。气象厅从 2021 年起只继续观测梅、樱花、绣球、芒、银杏和枫树，其他植物的记录到 2020 年为止。</p>
      <BloomTable lang="zh" />

      <h2>怎么用这些日期安排赏花</h2>
      <ul>
        <li><strong>开花不等于好看</strong>：樱花开 5～6 朵就算“开花”，到盛开平年还要 {full.normal - sakura.normal} 天。想看满树的花，按盛开日期安排。</li>
        <li><strong>看银杏要赶在落叶前</strong>：平年从变黄到落叶只有约 {fall.normal - ginkgo.normal} 天，大风或下雨后会落得更快。街上哪里银杏多，见<Link href="/street-trees#ginkgo-biloba" className="link">行道树地图</Link>。</li>
        <li><strong>绣球的“开花”看中央</strong>：彩色的大“花瓣”是萼片，观测以花球里细小的真花开放为准，不看花球有没有变色。</li>
        <li><strong>同一城市也有早晚</strong>：向阳、背阴、品种和树龄不同，日期可能差几天到一周以上。</li>
      </ul>

      <h2>日本九个城市的平年日期</h2>
      <p>
        樱花大体由南向北开：福冈 {city("004", "福岡")}，东京 {city("004", "東京")}，札幌 {city("004", "札幌")}。
        秋天是札幌最早变色，银杏在 {city("013", "札幌")}就变黄。
      </p>
      <BloomCityTable lang="zh" />

      <h2>对照本站的实拍</h2>
      <p>
        5 月 16 日拍的银杏，离平年的发芽日（{formatDay(getPhenology("012").normal)}）约 40 天，叶子已完全展开，还要再过半年才变黄。
      </p>
      <ArticlePhoto file="ginkgo-biloba/leaf-01.jpg" />
      <p>同一天的<PlantLink slug="acer-palmatum">鸡爪槭</PlantLink>也是绿叶，但枝上已经有带翅的幼果。变红平年在 {formatDay(getPhenology("015").normal)}。</p>
      <ArticlePhoto file="acer-palmatum/leaf-02.jpg" />
      <p>11 月 15 日的<PlantLink slug="lagerstroemia-indica">紫薇</PlantLink>：叶子从边缘开始变黄，比银杏变黄的平年日期还早一周多。</p>
      <ArticlePhoto file="lagerstroemia-indica/leaf-01.jpg" />

      <h2>数据说明</h2>
      <ul>
        <li>
          出处：日本气象厅<a href={PHENOLOGY_SOURCE} className="link" target="_blank" rel="noopener noreferrer">“生物季節観測の情報”</a>（按公共データ利用規約第 1.0 版使用），由本站整理和计算。观测标准见<a href={PHENOLOGY_GUIDE} className="link" target="_blank" rel="noopener noreferrer">“生物季節観測指針”</a>。
        </li>
        <li>表中的日期是标本木的观测日，不是全东京所有树的日期。这里是过去的记录，不是预报。</li>
        <li>樱花的标本木是染井吉野，在<Link href="/articles/yasukuni-sakura-standard-tree" className="link">靖国神社</Link>。枫树原则上观测鸡爪槭，札幌等地用同属的其他种代替。</li>
        <li>梅花和山茶有时在前一年 12 月就开花，仍算作下一年的花期。部分年份没有记录；山踯躅只有 {getPhenology("006").years.length} 年，白车轴草只有 {getPhenology("052").years.length} 年的数据（到 {lastObserved(getPhenology("052"))} 年）。</li>
        <li>各年代平均只在该年代有 5 年以上记录时画出。</li>
      </ul>
    </AtlasLayout>
  );
}
