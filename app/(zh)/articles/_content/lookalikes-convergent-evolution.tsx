import Link from "next/link";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

const EVERGREENS = [
  { slug: "camellia-japonica", order: "杜鹃花目", arrange: "互生" },
  { slug: "quercus-glauca", order: "壳斗目", arrange: "互生" },
  { slug: "pittosporum-tobira", order: "伞形目", arrange: "互生，聚生枝顶" },
  { slug: "euonymus-japonicus", order: "卫矛目", arrange: "对生" },
  { slug: "osmanthus-heterophyllus", order: "唇形目", arrange: "对生" },
];

export default function LookalikesConvergentEvolution() {
  return (
    <>
      <p className="article-lead">认植物时，我们很自然地以为“长得像的就是近亲”。但在谱系上，这条规律经常失灵：叶子都带刺的两种树可能分属两个目，都能爬墙的两种藤可能来自两个毫不相干的科。生物学上把这种现象叫作“趋同演化”。这篇文章用本站的实拍植物，看看哪些相似是“撞衫”，以及怎样分辨。</p>

      <h2>什么是趋同演化</h2>
      <p>趋同演化指的是：亲缘关系很远的生物，因为生活在相似的环境、面对相似的问题，各自演化出了相似的外形或结构。最常举的动物例子是鸟的翅膀和蝙蝠的翅膀——都能飞，但一个由前肢和羽毛构成，一个由手指之间的皮膜构成，来源完全不同。</p>
      <p>植物也一样。防止被啃食、在阴暗的林下往上爬、熬过寒冷或干燥的季节，这些问题在各个类群里都会遇到，解决办法也常常相似。结果就是：<strong>外形相似，可以是亲缘相近的结果，也可以只是“解决同一个问题”的结果</strong>。</p>

      <h2>例一：带刺的叶——柊树和枸骨</h2>
      <p><PlantLink slug="osmanthus-heterophyllus" />的叶缘有几对尖锐的刺齿，中国常见的枸骨（“鸟不宿”）叶子也带硬刺，两者在庭院里经常被弄混。但柊树是木犀科（<Link href="/order/lamiales" className="link">唇形目</Link>），和桂花同属；枸骨是冬青科（冬青目）。两者的共同点只有“叶子带刺”这一项。</p>
      <p>叶子带刺，主要的好处是让食草动物下不了口。一个有力的旁证是：柊树长大以后，上部枝条的叶子会变成全缘、没有刺的圆叶——高处的叶子够不着动物的嘴，也就不需要刺了。欧洲的枸骨叶冬青也有类似现象，下部枝条带刺、上部枝条的叶子刺少。两个不同科的植物，用了几乎一样的“策略”。</p>
      <ArticlePhoto file="osmanthus-heterophyllus/leaf-01.jpg" note="柊树的叶：对生，叶缘有大而尖的刺齿。枸骨的刺叶外形相似，但叶是互生的。" />
      <p><strong>怎么分辨</strong>：看叶子在枝上的排列。柊树的叶两两<strong>对生</strong>，枸骨的叶<strong>互生</strong>。再看果实：柊树结暗紫黑色的核果，枸骨冬天结红果。</p>

      <h2>例二：爬墙的藤——日本常春藤和爬山虎</h2>
      <p>在东京，大树的树干上、老建筑的墙面上，常能看到两种爬满墙的藤本：常绿的<PlantLink slug="hedera-rhombea" />（日文叫“冬蔦”）和秋天变红落叶的爬山虎（地锦，日文叫“夏蔦”）。日文里两者都叫“蔦”，看起来像同一类植物的两个品种。</p>
      <p>实际上，日本常春藤是五加科，属于<Link href="/order/apiales" className="link">伞形目</Link>；爬山虎是葡萄科，属于葡萄目。它们爬墙的“工具”也完全不同：</p>
      <ul>
        <li><strong>日本常春藤</strong>：茎的节上长出短而密的<strong>气生根</strong>，像无数小钩子一样贴在墙上。</li>
        <li><strong>爬山虎</strong>：靠<strong>卷须</strong>攀爬，卷须末端膨大成<strong>吸盘</strong>，牢牢粘在墙面上。卷须是葡萄科的共同特征，葡萄也有。</li>
      </ul>
      <p>同样是在阴暗的林下靠别的物体往上爬，两种植物用不同的器官，演化出了相同的本领。这种功能相同、来源不同的结构，叫作“同功器官”。</p>
      <ArticlePhoto file="hedera-rhombea/leaf-01.jpg" note="日本常春藤的叶：厚革质、常绿，有光泽。它用茎上的气生根攀爬，而爬山虎用卷须末端的吸盘。" />

      <h2>例三：油亮的厚叶——五个目的“常绿革质叶”</h2>
      <p>在东京的公园和绿篱里，有一大类叶子厚而硬、表面油亮、冬天也不落的树。只看叶子，它们给人的印象非常相似。但本站拍到的这五种，来自五个不同的目：</p>
      <div className="article-table-wrap">
        <table className="article-table">
          <thead>
            <tr>
              <th>植物</th>
              <th>所在的目</th>
              <th>叶序</th>
            </tr>
          </thead>
          <tbody>
            {EVERGREENS.map((e) => (
              <tr key={e.slug}>
                <td>
                  <PlantLink slug={e.slug} />
                </td>
                <td>{e.order}</td>
                <td>{e.arrange}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>这种叶子是东亚温暖湿润地区常绿阔叶林（日本称“照叶树林”）的典型特征。厚厚的角质层让叶片表面发亮，能减少水分散失，也让叶子能熬过冬天、用上好几年。在相同的气候下，许多不同类群的树都演化出了这种叶子。</p>
      <ArticlePhoto file="camellia-japonica/leaf-01.jpg" note="山茶的叶：厚革质，表面油亮。冬青卫矛、海桐、青冈栎、柊树的叶也有类似质感，但它们分属五个不同的目。" />
      <p><strong>怎么分辨</strong>：同样先看叶序。上表中，冬青卫矛和柊树是对生，其余三种是互生。互生的三种里，海桐的叶聚在枝顶、全缘反卷；青冈栎只有叶片上半部有粗锯齿、叶背灰白；山茶的叶缘有细锯齿。</p>

      <h2>例四：整齐的平行侧脉——千金榆和榉树</h2>
      <p><PlantLink slug="carpinus-cordata" />和<PlantLink slug="zelkova-serrata" />的叶子都有一排笔直平行的侧脉，每条侧脉一直伸到叶缘的锯齿里。这种叶脉在壳斗目（千金榆、麻栎、板栗）里很常见，但榉树是榆科，属于蔷薇目。</p>
      <p>两者的区别在细节上：千金榆的叶基是明显的心形，锯齿是刺毛状的重锯齿，侧脉多达 15～20 对；榉树的叶基略歪，锯齿是整齐的弧形单锯齿，侧脉通常只有 8～14 对。</p>
      <ArticlePhoto file="zelkova-serrata/leaf-02.jpg" note="榉树的叶：侧脉平行、直达锯齿，和千金榆相似，但锯齿是整齐的弧形单锯齿。" />

      <h2>反过来：长得不像，却是近亲</h2>
      <p>趋同演化让远亲变得相似；而在另一个方向上，近亲也可能因为适应不同的生活方式而变得面目全非：</p>
      <ul>
        <li><PlantLink slug="pittosporum-tobira" />（修剪成球的灌木）和<PlantLink slug="hedera-rhombea" />（爬墙的藤本）同属伞形目。</li>
        <li><PlantLink slug="zelkova-serrata" />（花小而不显眼的大乔木）和<PlantLink slug="prunus-jamasakura" />（满树繁花）同属蔷薇目。</li>
        <li><PlantLink slug="camellia-japonica" />、<PlantLink slug="rhododendron-simsii" />和<PlantLink slug="ardisia-crenata" />同属杜鹃花目。</li>
      </ul>
      <p>这些例子在<Link href="/articles/apg-classification-changes" className="link">另一篇文章</Link>里有更详细的介绍。</p>

      <h2>哪些特征更“诚实”</h2>
      <p>既然外形会骗人，认植物时该相信什么？经验上，可以按下面的顺序判断：</p>
      <ol>
        <li><strong>花和果实的结构</strong>最能反映亲缘关系：花瓣数目、雄蕊的排列、子房的位置、果实的类型。传统分类主要也是依据这些。</li>
        <li><strong>叶序</strong>（对生还是互生）比较稳定，在同一个属、甚至同一个科里往往一致。本文的几个例子，都能靠叶序先排除一半。</li>
        <li><strong>叶形、叶质、刺、颜色</strong>最容易受环境影响，也最容易“撞衫”，只适合在缩小范围之后用来区分近似种。</li>
      </ol>
      <p>当然，真正判断亲缘关系，最终依靠的是 DNA。现代分类体系（APG）就是这样建立起来的。本站的分类都按这个体系整理，可以在<Link href="/lineage" className="link">谱系地图</Link>中看到每种植物真正的位置。</p>

      <p>
        相关阅读：<Link href="/articles/misleading-plant-names" className="link">名字会骗人：冬青卫矛不是冬青，海桐也不是桐</Link>
      </p>
    </>
  );
}
