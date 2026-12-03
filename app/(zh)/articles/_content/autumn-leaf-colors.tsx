import Link from "next/link";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

const TREES = [
  { slug: "ginkgo-biloba", color: "鲜黄色", note: "整棵树颜色均匀，东京一般在 11 月下旬到 12 月上旬最好看" },
  { slug: "acer-palmatum", color: "红色为主", note: "向阳的一侧通常比背阴处红得更深" },
  { slug: "acer-buergerianum", color: "黄、橙、红", note: "同一条街上的树，颜色常常各不相同" },
  { slug: "cornus-florida", color: "紫红色", note: "9 月下旬就开始变色，比多数行道树早" },
  { slug: "zelkova-serrata", color: "黄、橙或红褐", note: "颜色因树而异，落叶前多变成褐色" },
  { slug: "cercidiphyllum-japonicum", color: "黄色", note: "变黄的落叶会散发焦糖般的甜香" },
  { slug: "quercus-acutissima", color: "黄褐色", note: "幼树的枯叶常挂在枝上过冬" },
  { slug: "lagerstroemia-indica", color: "红、橙、黄", note: "夏天开花，秋天叶色也值得一看" },
];

export default function AutumnLeafColors() {
  return (
    <>
      <p className="article-lead">每年 11 月，东京的银杏变成金黄，鸡爪槭红透，榉树则黄、橙、红褐各不相同。同样是落叶，为什么有的变黄，有的变红，有的直接变成褐色？这篇文章用本站拍到的植物，讲讲秋叶变色背后的三类色素，以及叶色和植物谱系之间的关系。</p>

      <h2>三类色素决定秋叶的颜色</h2>
      <p>叶子的颜色主要由三类色素决定：</p>
      <ul>
        <li><strong>叶绿素（绿色）</strong>：负责光合作用，含量最多，所以平时的叶子是绿的。</li>
        <li><strong>类胡萝卜素（黄色、橙色）</strong>：一直存在于叶子里，帮助吸收光能、保护叶绿体，只是平时被大量的叶绿素遮住了。</li>
        <li><strong>花青素（红色、紫色）</strong>：很多树的叶子里平时几乎没有花青素，秋天才开始大量合成。</li>
      </ul>
      <p>到了秋天，白天变短、气温下降，落叶树开始为落叶做准备：把叶子里的氮、磷等养分分解后运回枝干储存起来，再在叶柄基部形成一层“离层”，让叶子脱落。在这个过程中，叶绿素被分解，叶子就露出了原本的颜色。</p>

      <h2>变黄：被“揭开”的颜色</h2>
      <p>黄色是最常见的秋色。叶绿素分解后，原本就有的类胡萝卜素显现出来，叶子就变黄了。<PlantLink slug="ginkgo-biloba" />就是典型的例子：整棵树均匀地变成鲜黄色。</p>
      <ArticlePhoto file="ginkgo-biloba/leaf-01.jpg" note="五月的银杏叶。黄色的类胡萝卜素这时已经在叶子里，只是被大量叶绿素遮住了；秋天叶绿素分解后，黄色才显现出来。" />
      <p><PlantLink slug="cercidiphyllum-japonicum" />的叶子也变黄，而且有一个特别之处：变黄、落下的叶子会散发出焦糖或棉花糖一样的甜香。这股香味来自叶子里产生的麦芽酚等物质。日文名“カツラ”有一种说法就来自“香出（かづ）る”，意思是散发香气。秋天走在连香树下，常常先闻到香味，才注意到树。</p>
      <ArticlePhoto file="cercidiphyllum-japonicum/leaf-01.jpg" note="连香树的圆心形叶（初夏）。秋天变黄后，落叶会散发甜香。" />

      <h2>变红：秋天新合成的颜色</h2>
      <p>红色和黄色不同，它不是“揭开”的，而是秋天新<strong>合成</strong>的。叶子在落叶前利用积累的糖分合成花青素，叶子就变成红色或紫红色。</p>
      <p>花青素的合成受天气影响很大。一般来说，<strong>白天晴朗、夜间凉爽（但不结霜）</strong>的年份，红叶最鲜艳：白天光合作用产生的糖分多，夜里低温又让糖分留在叶中。这也是<PlantLink slug="acer-palmatum" />向阳一侧常常比背阴一侧更红的原因。</p>
      <p>为什么要在落叶前专门花力气合成新色素？目前比较有力的解释是：花青素像一层“遮阳伞”，在叶绿素分解、叶子变得脆弱的时候，减轻强光造成的损伤，让养分回收得更充分。</p>
      <ArticlePhoto file="cornus-florida/leaf-01.jpg" note="11 月的花水木叶：已经变成紫红色。花水木是东京变色最早的行道树之一。" />

      <h2>变褐：细胞死去后的颜色</h2>
      <p><PlantLink slug="quercus-acutissima" />、<PlantLink slug="zelkova-serrata" />等树的叶子，最后常常变成褐色。褐色主要来自叶子里的单宁等物质：细胞死亡后，这些物质氧化，就形成了褐色。栎类的叶子含单宁较多，所以秋色多偏黄褐。</p>
      <ArticlePhoto file="zelkova-serrata/leaf-01.jpg" note="11 月中旬落在地上的榉树叶，已经变成褐色。叶缘整齐的弧形锯齿依然清晰。" />

      <h2>本站植物的秋色一览</h2>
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
      <p>常绿树（山茶、青冈栎、海桐等）没有集中的秋色，它们的老叶通常在春天新叶长出前后陆续脱落，偶尔可以看到几片变黄或变红的老叶。</p>

      <h2>秋叶颜色和谱系有关系吗</h2>
      <p>有一些规律，但不能完全依靠：</p>
      <ul>
        <li><strong>同属的植物，秋色往往相近</strong>。槭属的很多种都会变红或变橙，日文“紅葉（もみじ）”几乎就是槭树的代名词。山茱萸属的花水木和山茱萸，秋天也都变成红色。</li>
        <li><strong>但红色秋叶在许多不同的科里都有出现</strong>。槭属（无患子科）、花水木（山茱萸科）、紫薇（千屈菜科）、漆树类（漆树科）都会变红，它们分属不同的目。秋叶变红，看来是不同的谱系在相似的环境下各自“发现”的办法，有点像<Link href="/articles/lookalikes-convergent-evolution" className="link">趋同演化</Link>。</li>
        <li><strong>同一种树，颜色也会因个体和环境而不同</strong>。榉树就是最好的例子：同一条路上，有的树变黄，有的变橙，有的变成红褐色。日照、土壤、树龄以及遗传上的个体差异都会影响叶色。</li>
      </ul>
      <p>所以，秋色可以作为辅助线索，但认树时还是要结合叶形、叶序和果实来判断。</p>

      <h2>东京赏秋叶的顺序</h2>
      <p>在东京市区，大致可以按这个顺序观察：9 月下旬，花水木最先变成紫红色；11 月中下旬，榉树、银杏和连香树陆续变色；11 月下旬到 12 月上旬，鸡爪槭最红。每年的时间会随气温提前或推迟一到两周。</p>
      <p>
        想按季节查看植物照片，可以从<Link href="/lineage" className="link">谱系地图</Link>进入各个植物页面，页面里的照片都标注了拍摄季节。
      </p>
    </>
  );
}
