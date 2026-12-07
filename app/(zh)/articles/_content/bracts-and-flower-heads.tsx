import Link from "next/link";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

const TRICKS = [
  { name: "花水木、四照花", family: "山茱萸科（山茱萸目）", looks: "4 片白色或粉色“花瓣”", really: "总苞片，真正的花在中央" },
  { name: "珙桐（鸽子树）", family: "蓝果树科（山茱萸目）", looks: "2 片下垂的白色大“花瓣”", really: "苞片，中央是一团小花" },
  { name: "绣球", family: "绣球科（山茱萸目）", looks: "一朵朵 4 瓣的“花”", really: "不育的装饰花，“花瓣”其实是萼片" },
  { name: "菊花", family: "菊科（菊目）", looks: "一朵花", really: "头状花序，由几十到几百朵小花组成" },
  { name: "一品红", family: "大戟科（金虎尾目）", looks: "红色的“花瓣”", really: "苞片，中央的小黄点才是花序" },
  { name: "三角梅（叶子花）", family: "紫茉莉科（石竹目）", looks: "紫红色的“花瓣”", really: "3 片苞片，每片上贴着一朵细管状的小花" },
];

export default function BractsAndFlowerHeads() {
  return (
    <>
      <p className="article-lead">花水木的白色“花瓣”是总苞片，一朵菊花是由许多小花组成的头状花序，绣球花序边缘的大“花”不结种子。本文整理这几类结构的形态和在谱系中的分布。</p>

      <h2>术语</h2>
      <ul>
        <li><strong>花</strong>：典型的花由外向内依次为萼片、花瓣、雄蕊和雌蕊。</li>
        <li><strong>花序</strong>：多朵花按一定方式排列在花轴上。</li>
        <li><strong>苞片</strong>：着生于花或花序下方的变态叶。多数小而绿；部分植物的苞片大而鲜艳，代替花瓣吸引传粉昆虫。</li>
      </ul>
      <p>花序中的小花排列紧密、外围有显眼的苞片或特化花时，整个花序外观如一朵大花。常见例子：</p>
      <div className="article-table-wrap">
        <table className="article-table">
          <thead>
            <tr>
              <th>植物</th>
              <th>科（目）</th>
              <th>看起来像</th>
              <th>实际上是</th>
            </tr>
          </thead>
          <tbody>
            {TRICKS.map((t) => (
              <tr key={t.name}>
                <td>{t.name === "花水木、四照花" ? <><PlantLink slug="cornus-florida">花水木</PlantLink>、四照花</> : t.name === "菊花" ? <PlantLink slug="chrysanthemum-morifolium" /> : t.name}</td>
                <td>{t.family}</td>
                <td>{t.looks}</td>
                <td>{t.really}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>花水木：总苞片</h2>
      <p><PlantLink slug="cornus-florida" />花期 4～5 月。每个“花”有 4 片先端凹缺的白色或粉色<strong>总苞片</strong>；真正的花位于中央，约二十朵黄绿色小花聚成一团，每朵具 4 片小花瓣和 4 枚雄蕊。</p>
      <p>这 4 片苞片在冬季包被花芽，起芽鳞的作用；春季继续生长并变白。苞片先端的凹缺是芽鳞尖端冬季枯萎留下的痕迹。冬季枝顶的洋葱形芽即为花芽。</p>
      <p>中国和日本原产的近缘种四照花结构相同，苞片先端尖而不凹，花期约晚一个月。</p>

      <h2>山茱萸目中的三种形式</h2>
      <p><Link href="/order/cornales" className="link">山茱萸目</Link>内可见三种不同的结构：</p>
      <ul>
        <li><strong>总苞片代替花瓣</strong>：山茱萸科的花水木、四照花。</li>
        <li><strong>花序下方的大苞片</strong>：蓝果树科的珙桐，中国特有，花序下有两片下垂的白色大苞片，俗称“鸽子树”。</li>
        <li><strong>不育的装饰花</strong>：绣球科的绣球。花序边缘大而显眼的是<strong>装饰花</strong>，不结种子，“花瓣”实为萼片；中央密集的小花为可育花。园艺上的球形绣球几乎整个花序都是装饰花。</li>
      </ul>
      <p>目前没有证据表明这三种结构同源，较可能是分别演化而来。同目中也有花部结构普通的植物，如绣球科的<PlantLink slug="deutzia-gracilis" />，花为普通的 5 瓣白花。</p>
      <ArticlePhoto file="deutzia-gracilis/flower-01.jpg" note="姬空木（溲疏属）的花，每朵都是具花瓣的完整小花。与绣球同科，但无装饰花。" />

      <h2>菊花：头状花序</h2>
      <p><PlantLink slug="chrysanthemum-morifolium" />与向日葵、蒲公英同属菊科。菊科的“一朵花”是<strong>头状花序</strong>：许多无柄小花密生于膨大的花托上，外围为绿色<strong>总苞</strong>。</p>
      <ul>
        <li><strong>舌状花</strong>：位于边缘，花冠向一侧伸出舌状片，外观如花瓣。</li>
        <li><strong>管状花</strong>：位于中央，花冠细管状，每个黄色小点为一朵花。</li>
      </ul>
      <ArticlePhoto file="chrysanthemum-morifolium/flower-01.jpg" note="菊花的头状花序：外圈每片“花瓣”是一朵舌状花，中央黄色部分由许多管状花组成。" />
      <p>园艺菊花经长期选育，舌状花数量增加，部分品种几乎全为舌状花，即重瓣菊。</p>
      <ArticlePhoto file="chrysanthemum-morifolium/flower-02.jpg" note="小菊：每个头状花序由外圈舌状花和中央管状花组成。" />
      <p>头状花序是菊科最重要的鉴别特征。菊科是物种最多的被子植物科之一，头状花序使昆虫一次停留即可为多朵花传粉，被认为是其多样化的原因之一。</p>

      <h2>对照：单朵花</h2>
      <p><PlantLink slug="rhododendron-simsii" />的花为单朵花：漏斗形花冠由 5 片花瓣合生，先端 5 裂，中央伸出约 10 枚雄蕊和 1 枚雌蕊。</p>
      <ArticlePhoto file="rhododendron-simsii/flower-01.jpg" note="杜鹃的花：花冠 5 裂，雄蕊和雌蕊着生于同一朵花中央。" />

      <h2>判断方法</h2>
      <ol>
        <li><strong>看中央</strong>：中心为一团密集颗粒，放大后可分辨出各具花瓣、雄蕊的小花，即为花序。</li>
        <li><strong>看“花瓣”质地</strong>：苞片通常比花瓣厚，具叶状脉，颜色保持时间较长。一品红、三角梅观赏期长，原因即在于此。</li>
        <li><strong>看着生位置</strong>：花瓣与雄蕊、雌蕊同属一朵花；苞片着生于整个花序下方。</li>
      </ol>

      <p>
        相关阅读：<Link href="/articles/lookalikes-convergent-evolution" className="link">长得像不等于亲戚：柊树与枸骨、常春藤与爬山虎的趋同演化</Link>
      </p>
    </>
  );
}
