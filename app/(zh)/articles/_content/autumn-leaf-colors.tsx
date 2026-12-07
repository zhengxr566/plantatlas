import Link from "next/link";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

const TREES = [
  { slug: "ginkgo-biloba", color: "鲜黄色", note: "全树颜色均匀，东京一般在 11 月下旬至 12 月上旬最盛" },
  { slug: "acer-palmatum", color: "红色为主", note: "向阳一侧通常比背阴处红得更深" },
  { slug: "acer-buergerianum", color: "黄、橙、红", note: "同一街道的植株颜色常不相同" },
  { slug: "cornus-florida", color: "紫红色", note: "9 月下旬开始变色，早于多数行道树" },
  { slug: "zelkova-serrata", color: "黄、橙或红褐", note: "因植株而异，落叶前多转为褐色" },
  { slug: "cercidiphyllum-japonicum", color: "黄色", note: "黄叶散发焦糖般的甜香" },
  { slug: "quercus-acutissima", color: "黄褐色", note: "幼树枯叶常宿存枝上过冬" },
  { slug: "lagerstroemia-indica", color: "红、橙、黄", note: "夏季开花，秋季叶片变色" },
];

export default function AutumnLeafColors() {
  return (
    <>
      <p className="article-lead">秋叶的颜色由三类色素决定：类胡萝卜素（黄、橙）、花青素（红、紫）和单宁氧化产物（褐）。以下按色素分类，列出本站实拍植物的秋色及其与谱系的关系。</p>

      <h2>三类色素</h2>
      <ul>
        <li><strong>叶绿素（绿色）</strong>：负责光合作用，含量最高，使叶片平时呈绿色。</li>
        <li><strong>类胡萝卜素（黄色、橙色）</strong>：常年存在于叶中，参与吸收光能、保护叶绿体，平时被叶绿素掩盖。</li>
        <li><strong>花青素（红色、紫色）</strong>：许多树种的叶片平时几乎不含，秋季才大量合成。</li>
      </ul>
      <p>秋季日照缩短、气温下降，落叶树将叶中的氮、磷等养分分解后运回枝干储存，并在叶柄基部形成离层使叶脱落。此过程中叶绿素分解，其他色素显现。</p>

      <h2>黄色：叶绿素分解后显现</h2>
      <p>黄色是最常见的秋色，来自叶绿素分解后显露的类胡萝卜素。<PlantLink slug="ginkgo-biloba" />全树均匀变为鲜黄色。</p>
      <ArticlePhoto file="ginkgo-biloba/leaf-01.jpg" note="五月的银杏叶。类胡萝卜素此时已存在，被叶绿素掩盖，秋季叶绿素分解后才显现。" />
      <p><PlantLink slug="cercidiphyllum-japonicum" />的叶也变黄，落叶散发焦糖或棉花糖般的甜香，来自叶中产生的麦芽酚等物质。日文名“カツラ”的一种词源解释为“香出（かづ）る”，即散发香气。</p>
      <ArticlePhoto file="cercidiphyllum-japonicum/leaf-01.jpg" note="连香树的圆心形叶（初夏）。秋季变黄，落叶散发甜香。" />

      <h2>红色：秋季新合成</h2>
      <p>红色并非原有色素显露，而是叶片在落叶前利用积累的糖分新<strong>合成</strong>花青素所致。</p>
      <p>花青素合成受天气影响大。<strong>白天晴朗、夜间凉爽而不结霜</strong>的年份红叶最鲜艳：白天光合作用产生的糖多，夜间低温使糖分留在叶中。<PlantLink slug="acer-palmatum" />向阳一侧常比背阴一侧更红，原因相同。</p>
      <p>关于落叶前合成花青素的功能，一种主要假说是：叶绿素分解期间，花青素可减轻强光对叶片的损伤，使养分回收更充分。</p>
      <ArticlePhoto file="cornus-florida/leaf-01.jpg" note="11 月的花水木叶，已呈紫红色。花水木是东京变色最早的行道树之一。" />

      <h2>褐色：细胞死亡后单宁氧化</h2>
      <p><PlantLink slug="quercus-acutissima" />、<PlantLink slug="zelkova-serrata" />等的叶最终常呈褐色，主要来自细胞死亡后单宁等物质的氧化。栎类叶片单宁含量较高，秋色多偏黄褐。</p>
      <ArticlePhoto file="zelkova-serrata/leaf-01.jpg" note="11 月中旬的榉树落叶，已呈褐色，叶缘弧形锯齿仍清晰。" />

      <h2>本站植物秋色一览</h2>
      <div className="article-table-wrap">
        <table className="article-table">
          <thead>
            <tr>
              <th>植物</th>
              <th>秋色</th>
              <th>观察要点</th>
            </tr>
          </thead>
          <tbody>
            {TREES.map((t) => (
              <tr key={t.slug}>
                <td>
                  <PlantLink slug={t.slug} />
                </td>
                <td>{t.color}</td>
                <td>{t.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>常绿树（山茶、青冈栎、海桐等）无集中秋色，老叶通常在春季新叶长出前后陆续脱落，偶见变黄或变红的老叶。</p>

      <h2>秋色与谱系</h2>
      <ul>
        <li><strong>同属植物秋色常相近。</strong>槭属多数种变红或变橙，日文“紅葉（もみじ）”几乎专指槭树。山茱萸属的花水木和山茱萸秋季均变红。</li>
        <li><strong>红色秋叶分布于多个科。</strong>槭属（无患子科）、花水木（山茱萸科）、紫薇（千屈菜科）、漆树类（漆树科）均变红，分属不同的目，红叶应是在不同谱系中分别出现的，类似<Link href="/articles/lookalikes-convergent-evolution" className="link">趋同演化</Link>。</li>
        <li><strong>同种植株间也有差异。</strong>同一街道的榉树可分别变黄、变橙或变红褐，受日照、土壤、树龄和个体遗传差异影响。</li>
      </ul>
      <p>秋色只能作为辅助线索，鉴定仍需结合叶形、叶序和果实。</p>

      <h2>东京市区的变色顺序</h2>
      <p>9 月下旬花水木最先转为紫红色；11 月中下旬榉树、银杏、连香树陆续变色；11 月下旬至 12 月上旬鸡爪槭最红。各年时间随气温提前或推迟一至两周。</p>
      <p>
        从<Link href="/lineage" className="link">谱系地图</Link>进入各植物页面，照片均标注拍摄季节。
      </p>
    </>
  );
}
