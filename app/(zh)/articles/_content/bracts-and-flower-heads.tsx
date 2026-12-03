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
      <p className="article-lead">春天的花水木开满白花，秋天的菊花一朵朵绽放，看起来都是再普通不过的“花”。但如果用植物学的眼光去看，花水木的白色“花瓣”并不是花瓣，一朵菊花其实是几百朵花。这篇文章讲讲植物是怎样用苞片、花序“伪装”成一朵大花的，以及这些“伪装术”在谱系上的分布。</p>

      <h2>先认识：花、花序和苞片</h2>
      <ul>
        <li><strong>花</strong>：一朵典型的花，由外向内依次是萼片、花瓣、雄蕊和雌蕊。</li>
        <li><strong>花序</strong>：许多朵花按一定方式排列在一起，就是花序。</li>
        <li><strong>苞片</strong>：长在花或花序下方的变态叶。多数苞片小而绿，不引人注意；但有些植物的苞片长得又大又鲜艳，取代了花瓣吸引昆虫的作用。</li>
      </ul>
      <p>当一个花序里的小花挤得很紧，外面再围上一圈显眼的苞片或特化的花时，整个花序看起来就像一朵大花。下表是常见的例子：</p>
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

      <h2>花水木：4 片“花瓣”是苞片</h2>
      <p>4～5 月，<PlantLink slug="cornus-florida" />开满白色或粉色的“花”。每朵“花”有 4 片先端凹缺的“花瓣”，但这 4 片其实是<strong>总苞片</strong>。真正的花在中央：二十朵左右黄绿色的小花挤成一团，每朵小花都有自己的 4 片小花瓣和 4 枚雄蕊，只是很小，不仔细看很容易忽略。</p>
      <p>花水木的苞片还有一段“前史”：冬天，这几片苞片包在花芽外面，充当保护花芽的芽鳞；春天它们继续长大、变白，成了吸引昆虫的“花瓣”。苞片先端的凹缺，就是芽鳞尖端在冬天枯萎后留下的痕迹。所以冬天看到枝顶那些洋葱形的花芽，就知道明年这里会开“花”。</p>
      <p>中国和日本原产的近亲四照花也是同样的结构，只是苞片先端尖而不凹，花期晚一个月左右。</p>

      <h2>山茱萸目的三种“伪装”</h2>
      <p>有意思的是，在<Link href="/order/cornales" className="link">山茱萸目</Link>里，能看到三种不同的“伪装”方式：</p>
      <ul>
        <li><strong>苞片当花瓣</strong>：山茱萸科的花水木、四照花。</li>
        <li><strong>大苞片做招牌</strong>：蓝果树科的珙桐。中国特有的珙桐在花序下方长着两片下垂的白色大苞片，远看像一群停在树上的白鸽，所以叫“鸽子树”。</li>
        <li><strong>不育花当招牌</strong>：绣球科的绣球。花序边缘那些大而显眼的“花”是<strong>装饰花</strong>，它们不结种子，大大的“花瓣”其实是萼片；花序中央密集的小花才是能结种子的可育花。园艺上常见的球形绣球，几乎整个花序都是装饰花。</li>
      </ul>
      <p>同一个目里出现这么多“伪装”方式，是不是来自同一个祖先？目前并没有证据说明它们同源，更可能是各自独立演化出来的。而且同目里也有花朵“老老实实”的植物，比如绣球科的<PlantLink slug="deutzia-gracilis" />，它的花就是普通的 5 瓣白花。</p>
      <ArticlePhoto file="deutzia-gracilis/flower-01.jpg" note="姬空木（溲疏属）的花：每一朵都是有真正花瓣的完整小花。它和绣球同属绣球科，却没有装饰花。" />

      <h2>菊花：一朵“花”是一个花序</h2>
      <p><PlantLink slug="chrysanthemum-morifolium" />和向日葵、蒲公英一样，属于菊科。菊科植物的“一朵花”其实是一个<strong>头状花序</strong>：许多无柄的小花密集地长在一个膨大的花托上，外面围着一圈绿色的<strong>总苞</strong>。</p>
      <ul>
        <li><strong>舌状花</strong>：长在边缘，每朵小花的花冠向一侧伸出一片长舌，看起来就像“花瓣”。</li>
        <li><strong>管状花</strong>：长在中央，花冠细管状，一个个小黄点就是一朵朵小花。</li>
      </ul>
      <ArticlePhoto file="chrysanthemum-morifolium/flower-01.jpg" note="菊花的头状花序：外圈的每一片“花瓣”都是一朵舌状花，中央的黄色部分由许多管状花组成。" />
      <p>园艺菊花经过长期选育，舌状花越来越多，有的品种整个花序几乎都是舌状花，就成了层层叠叠的重瓣菊。数一数一朵大菊花的“花瓣”，其实就是在数花的朵数。</p>
      <ArticlePhoto file="chrysanthemum-morifolium/flower-02.jpg" note="同一类型的小菊：每个头状花序都由外圈的舌状花和中央的管状花组成。" />
      <p>头状花序是菊科最重要的特征。菊科是开花植物中物种最多的科之一，这种“把许多小花打包成一朵大花”的方式，被认为是它成功的原因之一：昆虫停一次，就能给很多朵花传粉。</p>

      <h2>对照：真正的花瓣长什么样</h2>
      <p>和上面这些“伪装者”相比，<PlantLink slug="rhododendron-simsii" />的花是一朵货真价实的花：漏斗形的花冠由 5 片花瓣合生而成，先端 5 裂，中央伸出 10 枚左右的雄蕊和 1 枚雌蕊。花瓣、雄蕊、雌蕊都属于同一朵花。</p>
      <ArticlePhoto file="rhododendron-simsii/flower-01.jpg" note="杜鹃的花：花冠 5 裂，雄蕊和雌蕊从同一朵花的中央伸出。这才是一朵真正的花。" />

      <h2>怎样判断看到的是不是“一朵花”</h2>
      <ol>
        <li><strong>看中央</strong>：如果“花”的中心是一团密集的小颗粒，用放大镜看能分辨出一朵朵各有花瓣、雄蕊的小花，那就是花序。</li>
        <li><strong>看“花瓣”的质感</strong>：苞片往往比花瓣厚，有像叶子一样的叶脉，颜色也常常保持得更久。一品红、三角梅的“花”能观赏很长时间，正是因为那是苞片。</li>
        <li><strong>看“花瓣”和雄蕊的关系</strong>：真正的花瓣和雄蕊、雌蕊长在同一朵花里；苞片则长在整个花序的下方。</li>
      </ol>
      <p>下次赏花时，不妨凑近看看：眼前的这朵“花”，也许是一整个花园。</p>

      <p>
        相关阅读：<Link href="/articles/lookalikes-convergent-evolution" className="link">长得像不等于亲戚：柊树与枸骨、常春藤与爬山虎的趋同演化</Link>
      </p>
    </>
  );
}
