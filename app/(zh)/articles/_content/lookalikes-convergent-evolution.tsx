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
      <p className="article-lead">刺叶、攀援、常绿革质叶、平行侧脉等性状在多个不相关的科、目中分别出现。以下列出本站实拍植物中的四组例子及区分方法。</p>

      <h2>趋同演化</h2>
      <p>趋同演化指亲缘关系较远的生物在相似的环境压力下分别演化出相似的形态或结构。动物中的常见例子是鸟翼和蝙蝠翼：前者由前肢和羽毛构成，后者由指间皮膜构成，来源不同。</p>
      <p>植物面临的防啃食、林下攀援、越冬或耐旱等问题在各类群中普遍存在，解决方式常相似。因此<strong>形态相似可能源于近缘，也可能源于对同一问题的适应</strong>。</p>

      <h2>例一：刺叶——柊树和枸骨</h2>
      <p><PlantLink slug="osmanthus-heterophyllus" />叶缘有几对尖锐刺齿，枸骨（“鸟不宿”）的叶也有硬刺，庭院中常被混淆。柊树属木犀科（<Link href="/order/lamiales" className="link">唇形目</Link>），与桂花同属；枸骨属冬青科（冬青目）。</p>
      <p>刺叶的主要作用是防止食草动物取食。旁证是：柊树成年后上部枝条的叶变为全缘无刺；欧洲的枸骨叶冬青也是下部枝叶带刺、上部枝叶刺少。两个不同科的植物表现出相同的模式。</p>
      <ArticlePhoto file="osmanthus-heterophyllus/leaf-01.jpg" note="柊树的叶：对生，叶缘具大而尖的刺齿。枸骨刺叶外形相似，但为互生。" />
      <p><strong>区分</strong>：柊树叶<strong>对生</strong>，枸骨叶<strong>互生</strong>。柊树结暗紫黑色核果，枸骨冬季结红果。</p>

      <h2>例二：攀援藤本——日本常春藤和爬山虎</h2>
      <p>东京的树干和老建筑墙面上常见两种攀援藤本：常绿的<PlantLink slug="hedera-rhombea" />（日文“冬蔦”）和秋季变红落叶的爬山虎（地锦，日文“夏蔦”）。日文中两者都称“蔦”。</p>
      <p>日本常春藤属五加科（<Link href="/order/apiales" className="link">伞形目</Link>），爬山虎属葡萄科（葡萄目）。攀援器官不同：</p>
      <ul>
        <li><strong>日本常春藤</strong>：茎节上生短而密的<strong>气生根</strong>，附着于墙面。</li>
        <li><strong>爬山虎</strong>：以<strong>卷须</strong>攀援，卷须末端膨大成<strong>吸盘</strong>。卷须是葡萄科的共同特征，葡萄亦有。</li>
      </ul>
      <p>功能相同而来源不同的结构称“同功器官”。</p>
      <ArticlePhoto file="hedera-rhombea/leaf-01.jpg" note="日本常春藤的叶：厚革质、常绿、有光泽。以茎上气生根攀援，爬山虎则以卷须末端的吸盘攀援。" />

      <h2>例三：常绿革质叶——五个目</h2>
      <p>东京公园和绿篱中有一类叶厚而硬、表面油亮、冬季不落的树，仅凭叶片印象相似。本站拍到的以下五种分属五个目：</p>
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
      <p>此类叶是东亚温暖湿润地区常绿阔叶林（日本称“照叶树林”）的典型特征。厚角质层使叶面发亮、减少失水，叶片可越冬并使用数年。同一气候下多个类群都演化出这种叶。</p>
      <ArticlePhoto file="camellia-japonica/leaf-01.jpg" note="山茶的叶：厚革质，表面油亮。冬青卫矛、海桐、青冈栎、柊树的叶质感相近，分属五个目。" />
      <p><strong>区分</strong>：冬青卫矛和柊树对生，其余三种互生。互生者中，海桐叶聚生枝顶、全缘反卷；青冈栎仅叶片上半部有粗锯齿、叶背灰白；山茶叶缘具细锯齿。</p>

      <h2>例四：平行侧脉——千金榆和榉树</h2>
      <p><PlantLink slug="carpinus-cordata" />和<PlantLink slug="zelkova-serrata" />的叶都有一排笔直平行、直达锯齿的侧脉。此类叶脉在壳斗目（千金榆、麻栎、板栗）中常见，而榉树属榆科、蔷薇目。</p>
      <div className="article-table-wrap">
        <table className="article-table">
          <thead>
            <tr>
              <th></th>
              <th>千金榆</th>
              <th>榉树</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>叶基</td>
              <td>明显心形</td>
              <td>略歪斜</td>
            </tr>
            <tr>
              <td>锯齿</td>
              <td>刺毛状重锯齿</td>
              <td>整齐的弧形单锯齿</td>
            </tr>
            <tr>
              <td>侧脉</td>
              <td>15～20 对</td>
              <td>通常 8～14 对</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ArticlePhoto file="zelkova-serrata/leaf-02.jpg" note="榉树的叶：侧脉平行、直达锯齿，与千金榆相似，但为整齐的弧形单锯齿。" />

      <p>相反方向的情况，即近缘植物形态差异很大（如海桐与常春藤同属伞形目、榉树与山樱同属蔷薇目），见<Link href="/articles/apg-classification-changes" className="link">另一篇文章</Link>。</p>

      <h2>特征的可靠程度</h2>
      <ol>
        <li><strong>花和果实的结构</strong>最能反映亲缘：花瓣数、雄蕊排列、子房位置、果实类型。传统分类主要依据这些特征。</li>
        <li><strong>叶序</strong>（对生或互生）较稳定，在同属乃至同科内常一致。本文四组例子中有两组可先凭叶序区分。</li>
        <li><strong>叶形、叶质、刺、颜色</strong>最易受环境影响、最易趋同，仅适合在缩小范围后区分近似种。</li>
      </ol>
      <p>亲缘关系的最终判定依靠 DNA，APG 体系即据此建立。本站分类按该体系整理，各植物的位置见<Link href="/lineage" className="link">谱系地图</Link>。</p>

      <p>
        相关阅读：<Link href="/articles/misleading-plant-names" className="link">中文名与亲缘不符的植物：冬青卫矛、海桐、千金榆与榉树</Link>
      </p>
    </>
  );
}
