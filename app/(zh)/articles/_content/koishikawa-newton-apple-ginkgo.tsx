import Link from "next/link";
import TreeLocation from "@/app/components/TreeLocation";
import { ArticleExternalPhoto, ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

export default function KoishikawaNewtonAppleGinkgo() {
  return (
    <>
      <p className="article-lead">东京文京区的小石川植物园（东京大学大学院理学系研究科附属植物园）里有两棵和科学史有关的树：一棵是 1896 年发现游动精子的<PlantLink slug="ginkgo-biloba" />，一棵是从牛顿故居的苹果树嫁接而来的“牛顿的苹果”。</p>

      <h2>植物园本身</h2>
      <p>这里原是江户幕府 1684 年设立的“小石川御药园”，种植药用植物。1877 年东京大学成立后成为大学的附属植物园，是日本最早的植物园之一。</p>

      <h2>精子发现的银杏</h2>
      <p>1896 年，东京大学理学部植物学教室的助手平濑作五郎（1856–1925）在这棵银杏的胚珠里观察到了游动的精子。这是种子植物中第一次发现游动精子。同一年，池野成一郎在苏铁中也发现了精子。</p>
      <p>能在胚珠里找到精子，说明这棵树是<strong>雌株</strong>。植物园的介绍特别提到这一点，秋天树下会落满白果（银杏的种子）。</p>
      <ul>
        <li><strong>大小</strong>：树干周长约 4.9 米，树龄估计约 300 年。</li>
        <li><strong>来历</strong>：可能是 1718 年起管理御药园的冈田利左卫门所种，这里原是他的宅地。</li>
        <li><strong>差点被锯倒</strong>：1868 年御药园由幕府移交东京府时，园内大部分树木被砍伐。这棵银杏也被锯了，但因为太粗，到期限前没能锯断，因此留了下来，过去还有“锯子银杏”的别名。</li>
        <li><strong>纪念碑</strong>：树下立有“精子发现六十周年纪念”碑，刻有“昭和三十一年”（1956 年）。</li>
      </ul>
      <p>蕨类和苔藓的精子要在水里游向卵细胞，多数种子植物则由花粉管直接把精子送到卵旁。银杏和苏铁保留了游动精子，这一发现让人们看到种子植物和更古老的孢子植物之间的联系。详见<Link href="/articles/ginkgo-living-fossil" className="link">银杏为什么叫“活化石”</Link>。</p>
      <ArticleExternalPhoto id="story-koishikawa-ginkgo-stone" alt="小石川植物园精子发现银杏树下的纪念碑" note="碑上刻着“精子发现六十周年纪念”“昭和三十一年”，背后是那棵银杏的树干。" />
      {/* TODO: 换成本站在小石川植物园拍的这棵银杏全景 */}
      <ArticlePhoto file="ginkgo-biloba/leaf-01.jpg" note="银杏叶：扇形，叶脉二叉分支，没有中脉。（本站拍摄的银杏，不是这棵树本身）" />

      <h2>牛顿的苹果</h2>
      <p>据说牛顿看到苹果落地而想到万有引力。这个故事出自牛顿晚年的口述（斯图克利 1752 年的回忆录），并没有“苹果砸到头上”的说法。英国林肯郡牛顿故居（伍尔斯索普庄园）的一棵苹果树被认为就是故事里的那棵，后来用嫁接方法繁殖，分送到世界各地的科研机构（原树的情况见<Link href="/articles/woolsthorpe-newton-apple" className="link">牛顿的苹果树：伍尔斯索普庄园的原树和它的后代</Link>）。</p>
      <p>小石川植物园的这棵来历如下：</p>
      <ul>
        <li><strong>1964 年</strong>：英国国立物理学研究所（NPL）的萨瑟兰所长把嫁接苗赠送给日本学士院院长柴田雄次。（植物园的介绍写作“英国物理学研究所所长”，其他资料指为 NPL。）</li>
        <li><strong>病毒</strong>：苗木运到羽田机场时被检出感染苹果病毒（高接病）。按规定感染植株应当烧毁，这次作为特例，在小石川植物园隔离处理。</li>
        <li><strong>1981 年</strong>：去除病毒后种植到园内。之后又从这里嫁接分送到日本各地的研究机构、植物园和学校，被称为“培育科学之心的纪念树”。</li>
      </ul>
      <ArticleExternalPhoto id="story-koishikawa-newton-apple" alt="小石川植物园的“牛顿的苹果”" note="四周围着竹篱，旁边立有说明牌。" />
      {/* TODO: 换成本站拍的牛顿苹果（春天开花或秋天结果时） */}
      <p>牛顿的苹果树一般认为是一个叫“肯特之花”（Flower of Kent）的老品种，果实偏酸，多用于烹饪。这个品种自花授粉不易结果，植物园在旁边种了另一个苹果品种“由香里”作为授粉树。</p>

      <h2>苹果树怎么认</h2>
      <p>苹果（<i>Malus domestica</i>）是蔷薇科苹果属的落叶树：叶互生，卵形或椭圆形，边缘有锯齿，叶背常有绒毛；春天开 5 瓣的白花，常带粉红色；果实是“梨果”，果实顶端留有干枯的萼片。同属的<PlantLink slug="malus-halliana" />、<PlantLink slug="malus-micromalus" />也是常见的观赏树。</p>

      <h2>参观信息</h2>
      <ul>
        <li>开园时间 9:00～16:30（16:00 停止入园）。周一（遇节假日顺延到次日）和 12 月 29 日～1 月 3 日休园。</li>
        <li>门票：成人 500 日元，中小学生 150 日元。</li>
        <li>地址：东京都文京区白山 3-7-1，从都营三田线白山站步行约 10 分钟。</li>
        <li>以上信息可能变化，请以植物园官网为准。</li>
      </ul>

      <TreeLocation id="koishikawa" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          小石川植物园官网<a href="https://koishikawa-bg.jp/?p=2546" className="link" target="_blank" rel="noopener noreferrer">园内名树介绍</a>（银杏的大小、来历、锯子的故事；牛顿苹果的赠送、病毒和 1981 年种植）
        </li>
        <li>
          小石川植物园「<a href="https://koishikawa-bg.jp/ennai/ginkgo/" className="link" target="_blank" rel="noopener noreferrer">精子発見のイチョウ</a>」「<a href="https://koishikawa-bg.jp/ennai/newton/" className="link" target="_blank" rel="noopener noreferrer">ニュートンのリンゴ</a>」
        </li>
        <li>
          东京大学理学部<a href="https://www.s.u-tokyo.ac.jp/ja/rigakuru/feature/GzVMRLy5/" className="link" target="_blank" rel="noopener noreferrer">关于小石川植物园的专题文章</a>（御药园的历史、平濑作五郎）
        </li>
        <li>
          小石川植物园官网<a href="https://koishikawa-bg.jp/overview/guide/" className="link" target="_blank" rel="noopener noreferrer">参观指南</a>（开园时间与门票）
        </li>
        <li>
          Keesing, R. G. <a href="https://www.physics.wisc.edu/wp-content/uploads/2018/08/The-history-of-Newton%E2%80%99s-apple-tree.pdf" className="link" target="_blank" rel="noopener noreferrer">The history of Newton&apos;s apple tree</a>.（牛顿苹果树的传承与品种）
        </li>
      </ul>
    </>
  );
}
