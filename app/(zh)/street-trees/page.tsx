import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePhoto } from "@/app/components/ArticleBits";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import StreetTreeMap, { type StreetTreeOption } from "@/app/components/StreetTreeMap";
import StreetTreeTable from "@/app/components/StreetTreeTable";
import { SITE_URL, pageLanguages } from "@/lib/i18n";
import { loadPlants } from "@/lib/loadPlants";
import { isShowcasePlant } from "@/lib/showcase";
import { STREET_TREE_SOURCE, allStreetTrees, fmt, getStreetTree, percent, shownStreetTrees, streetTrees } from "@/lib/streetTrees";

const URL = `${SITE_URL}/street-trees`;
const TITLE = `东京行道树地图：${streetTrees.length} 种、22 万棵树在哪些路上｜Plant Atlas World`;
const DESCRIPTION =
  `用东京都公开数据标出都道上 22 万棵行道树的位置，包括银杏、花水木、榉树、樱花、香樟等 ${streetTrees.length} 种，可按树种和道路查看，附识别特征、棵数最多的路、树高和干周统计。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: pageLanguages({ zh: "/street-trees", ja: "/ja/street-trees", tw: "" }) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "Plant Atlas World", locale: "zh_CN", type: "website" },
};

const NAMES: Record<string, { name: string; photo: string; key: string }> = {
  "ginkgo-biloba": { name: "银杏", photo: "ginkgo-biloba/leaf-01.jpg", key: "叶扇形，叶脉二叉分支，没有中脉。冬天看枝上一个个突起的短枝。" },
  "cornus-florida": { name: "花水木", photo: "cornus-florida/habit-01.jpg", key: "四种里最矮。叶对生，侧脉呈弧形伸向叶尖；冬天枝顶有洋葱形的花芽。" },
  "acer-buergerianum": { name: "三角枫", photo: "acer-buergerianum/habit-01.jpg", key: "叶对生，先端浅裂成 3 片；树皮呈长条状剥落，冬天也容易认。" },
  "zelkova-serrata": { name: "榉树", photo: "zelkova-serrata/leaf-01.jpg", key: "枝条向上散开，整体像倒立的扫帚；叶互生，锯齿整齐，弯向叶尖。" },
};

const NAMED = Object.keys(NAMES);
// 数据没有写明物种的树：说明包含什么
const GROUP_NOTES: Record<string, string> = {
  sakura: "数据中只写“サクラ”，没有注明品种，可能包括染井吉野等多种樱花。垂枝樱另列。",
  platanus: "数据中写作“スズカケノキ”或“プラタナス”，没有区分三球悬铃木、二球悬铃木等种。",
  "evergreen-dogwood": "数据中写作“常緑ヤマボウシ”，是几种常绿四照花的统称，没有注明具体物种。",
};

export default function StreetTreesPage() {
  const plants = new Map(loadPlants().map((p) => [p.slug, p]));
  const options: StreetTreeOption[] = streetTrees.map((s) => {
    const p = s.group ? undefined : plants.get(s.slug);
    const features = p && [
      { label: "叶", text: p.leaf }, { label: "花", text: p.flower }, { label: "果", text: p.fruit }, { label: "树皮", text: p.bark },
    ].flatMap((f) => (f.text ? [{ label: f.label, text: f.text }] : []));
    return {
      slug: s.slug, name: s.cn, sub: s.ja, latin: s.latin, total: s.total, features,
      ...(isShowcasePlant(s.slug) ? { href: `/plant/${s.slug}` } : {}),
      ...(GROUP_NOTES[s.slug] ? { note: GROUP_NOTES[s.slug] } : s.merged ? { note: `合并统计：${s.merged.join("、")}` } : {}),
    };
  });
  const g = getStreetTree("ginkgo-biloba")!, a = getStreetTree("acer-buergerianum")!, z = getStreetTree("zelkova-serrata")!;
  const p = getStreetTree("platanus")!, k = getStreetTree("sakura")!;
  const top5 = streetTrees.slice(0, 5);
  return (
    <AtlasLayout>
      <Breadcrumb items={[{ name: "首页", href: "/" }, { name: "东京行道树地图" }]} />
      <h1>东京行道树地图</h1>
      <p>
        东京都公开了它所管理的道路（都道）上行道树的位置。这里整理了其中 {streetTrees.length} 种、{fmt(shownStreetTrees)} 棵，每个点是一棵树。
        先选树种，再点路名查看位置；放大后点击树点，可以看到所在道路、树高和干周。
      </p>
      <StreetTreeMap options={options} lang="zh" />

      <h2>从数据里看到什么</h2>
      <ul>
        <li><strong>五种树占了近四成</strong>：{top5.map((s) => s.cn).join("、")}合计 {percent(top5.reduce((n, s) => n + s.total, 0), allStreetTrees)}%。其中檵木多作绿篱，其余四种都是乔木。</li>
        <li><strong>悬铃木几乎都在 23 区</strong>：占 {percent(p.total - p.tama, p.total)}%。银杏有 {percent(g.total - g.tama, g.total)}% 在 23 区，文京区最多（{fmt(g.wards[0].n)} 棵）；花水木、三角枫和榉树则有 {percent(a.tama, a.total)}% 左右在多摩地区。</li>
        <li><strong>三角枫集中在明治大道</strong>：<span lang="ja">明治通り</span>一条路就有 {fmt(a.roads[0].n)} 棵，占全部三角枫的 {percent(a.roads[0].n, a.total)}%。</li>
        <li><strong>粗树以榉树最多</strong>：干周 2 米以上的榉树有 {fmt(z.thick)} 棵，樱花 {fmt(k.thick)} 棵，银杏 {fmt(g.thick)} 棵。</li>
      </ul>

      <h2>{streetTrees.length} 种行道树的统计</h2>
      <p>按棵数从多到少排列。点树种名，会在上方地图中显示。</p>
      <StreetTreeTable lang="zh" />

      <h2>四种常见行道树怎么认</h2>
      {NAMED.map((slug) => (
        <section key={slug}>
          <h3>{NAMES[slug].name}（<span lang="ja">{getStreetTree(slug)!.ja}</span>）</h3>
          <p>{NAMES[slug].key}<Link href={`/plant/${slug}`} className="link">{NAMES[slug].name}的详细特征</Link></p>
          <ArticlePhoto file={NAMES[slug].photo} />
        </section>
      ))}

      <h2>数据说明</h2>
      <ul>
        <li>
          出处：东京都建设局
          <a href={STREET_TREE_SOURCE} className="link" target="_blank" rel="noopener noreferrer">“都道の街路樹”</a>
          （<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" className="link" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>）。本站合并了 23 区和多摩两份文件，并重新统计。
        </li>
        <li>原始数据共 {fmt(allStreetTrees)} 棵。只收录能确定物种、且有 20 棵以上的树种；同一物种的别名和品种合并统计，中文名和学名由本站对应。</li>
        <li>只包含东京都管理的道路，不含国道、区市町村道路和公园，所以棵数不是全东京的总数。</li>
        <li>调查时间为令和 2～6 年度（2020～2024 年度），各区市不同；之后移栽或砍伐的树可能仍在图上。</li>
        <li>树高超过 32 米或干周超过 450 厘米的数值视为录入错误，按“无记录”处理；多数没有记录干周的树种，不给出干周中位数。</li>
        <li>底图：OpenStreetMap。</li>
      </ul>
      <p>有历史故事的单棵树见<Link href="/trees" className="link">名树地图</Link>。</p>
    </AtlasLayout>
  );
}
