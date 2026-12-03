import Link from "next/link";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

const NAMES = [
  { plant: "euonymus-japonicus", name: "冬青卫矛（大叶黄杨）", sounds: "冬青、黄杨", real: "卫矛科 · 卫矛目", truth: "和冬青、黄杨分属三个不同的目" },
  { plant: "pittosporum-tobira", name: "海桐", sounds: "泡桐、梧桐", real: "海桐科 · 伞形目", truth: "和各种“桐”都不同科，反而和常春藤同目" },
  { plant: "carpinus-cordata", name: "千金榆", sounds: "榆树", real: "桦木科 · 壳斗目", truth: "不是榆科，和麻栎同目" },
  { plant: "zelkova-serrata", name: "榉树", sounds: "—", real: "榆科 · 蔷薇目", truth: "名字里没有“榆”，却是真正的榆科" },
  { plant: "cornus-florida", name: "花水木", sounds: "水木（灯台树）", real: "山茱萸科 · 山茱萸目", truth: "名字没骗人，和水木同属" },
  { plant: "osmanthus-heterophyllus", name: "柊树（刺桂）", sounds: "桂花", real: "木犀科 · 唇形目", truth: "名字没骗人，和桂花同属" },
];

export default function MisleadingPlantNames() {
  return (
    <>
      <p className="article-lead">中文植物名大多来自外形、用途或古老的俗称，并不是按亲缘关系起的。于是常常出现这样的情况：名字里带“冬青”的不是冬青，带“桐”的不是桐，带“榆”的不是榆。这篇文章用本站实拍的植物，看看哪些名字会“骗人”，以及怎样不被骗。</p>

      <h2>一张表看懂</h2>
      <div className="article-table-wrap">
        <table className="article-table">
          <thead>
            <tr>
              <th>植物</th>
              <th>名字让人联想到</th>
              <th>实际所在的科和目</th>
              <th>结论</th>
            </tr>
          </thead>
          <tbody>
            {NAMES.map((n) => (
              <tr key={n.plant}>
                <td>
                  <PlantLink slug={n.plant}>{n.name}</PlantLink>
                </td>
                <td>{n.sounds}</td>
                <td>{n.real}</td>
                <td>{n.truth}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>冬青卫矛：一个名字，牵扯三个目</h2>
      <p><PlantLink slug="euonymus-japonicus" />是城市绿篱里最常见的植物之一，园林上更常叫它“大叶黄杨”。这一个植物，名字里就同时出现了“冬青”和“黄杨”两种别的植物，而它自己是卫矛科卫矛属。</p>
      <p>放到谱系上看，差距相当大：</p>
      <ul>
        <li><strong>冬青卫矛</strong>：卫矛科，卫矛目，属于蔷薇类（rosids）这一大支。</li>
        <li><strong>冬青</strong>（冬青属）：冬青科，冬青目，属于菊类（asterids）这一大支。</li>
        <li><strong>黄杨</strong>（黄杨属）：黄杨科，黄杨目，是真双子叶植物里很早就分出去的一支。</li>
      </ul>
      <p>换句话说，冬青卫矛和冬青的关系，并不比它和山樱、麻栎的关系更近。叫它“冬青”，是因为叶子常绿、厚而有光泽；叫它“大叶黄杨”，是因为它和黄杨一样对生、耐修剪，常被剪成绿篱。更麻烦的是，黄杨科里也有一种植物的中文名叫“大叶黄杨”（<i>Buxus megistophylla</i>），同一个名字指两种不同科的植物，查资料时只能靠学名区分。</p>
      <ArticlePhoto file="euonymus-japonicus/leaf-01.jpg" note="冬青卫矛的叶：对生、厚革质、边缘有浅钝锯齿。名字里的“冬青”和“黄杨”都只是外形上的比喻。" />

      <h2>海桐：带“桐”字的树几乎都不是一家</h2>
      <p>中文里叫“桐”的树很多，它们大多叶子宽大、木材轻软，于是共用了这个字。但从谱系上看，它们分散在完全不同的地方：</p>
      <ul>
        <li><strong>泡桐</strong>：泡桐科，唇形目。</li>
        <li><strong>梧桐</strong>：锦葵科，锦葵目。</li>
        <li><strong>油桐</strong>：大戟科，金虎尾目。</li>
        <li><strong>海桐</strong>：海桐科，伞形目。</li>
      </ul>
      <p><PlantLink slug="pittosporum-tobira" />是一种叶片集生枝顶的常绿灌木，和高大的泡桐、梧桐在外形上也没什么相似之处。它在 APG 体系中属于<Link href="/order/apiales" className="link">伞形目</Link>，最近的“亲戚”反而是同目的五加科，比如本站拍到的<PlantLink slug="hedera-rhombea" />。</p>
      <ArticlePhoto file="pittosporum-tobira/leaf-02.jpg" note="海桐的叶：互生但聚在枝顶，倒卵形、全缘，边缘向背面反卷。它和各种“桐”都不同科。" />

      <h2>千金榆和榉树：一个叫“榆”不是榆，一个不叫“榆”却是榆</h2>
      <p><PlantLink slug="carpinus-cordata" />的名字里有“榆”，可能是因为叶子上整齐的平行侧脉让人联想到榆树。但它其实是桦木科鹅耳枥属，属于<Link href="/order/fagales" className="link">壳斗目</Link>，和<PlantLink slug="quercus-acutissima" />、<PlantLink slug="quercus-glauca" />等橡子树同目。夏秋挂满枝头、像啤酒花一样的果序，是桦木科鹅耳枥属的特征，榆树没有。</p>
      <p>反过来，<PlantLink slug="zelkova-serrata" />的名字里没有“榆”，却是正宗的榆科植物，和榆树同科不同属。按 APG 体系，榆科又在<Link href="/order/rosales" className="link">蔷薇目</Link>里，所以榉树和<PlantLink slug="prunus-jamasakura" />是同目植物。</p>
      <ArticlePhoto file="carpinus-cordata/leaf-01.jpg" note="千金榆的果序：许多膜质果苞层层叠起，像一串啤酒花。榆树没有这样的果序，千金榆其实是桦木科。" />

      <h2>名字没有骗人的例子</h2>
      <p>当然，并不是所有俗名都不可信。有些名字恰好反映了真实的亲缘关系：</p>
      <ul>
        <li><strong><PlantLink slug="cornus-florida" /></strong>：日文名“ハナミズキ”的意思是“开花的水木”。水木（灯台树）和花水木确实同为山茱萸科山茱萸属，叶脉都向叶尖弯成弧形。</li>
        <li><strong><PlantLink slug="osmanthus-heterophyllus" /></strong>：中文别名“刺桂”，意思是“带刺的桂花”。它和桂花同为木犀科木犀属，初冬开的小白花也有类似桂花的香气。</li>
        <li><strong><PlantLink slug="camellia-japonica" /></strong>和茶树：名字都带“茶”，确实同为山茶科山茶属。</li>
      </ul>
      <p>有意思的是，日本把一种带刺叶、结红果的欧洲植物叫作“西洋柊”（セイヨウヒイラギ），它其实是冬青属的枸骨叶冬青，和柊树并不同科；日本还把中国的枸骨叫“柊黐”（ヒイラギモチ）。同样是“柊”，在日文名里也指向了两个不同的科。</p>

      <h2>为什么俗名靠不住</h2>
      <ul>
        <li><strong>按外形起名</strong>：叶子像冬青、木材像桐、叶脉像榆，就借用了它们的名字。外形相似往往只是适应相同环境的结果，不代表亲缘相近。</li>
        <li><strong>按用途起名</strong>：同样用作绿篱、同样剪成球形的植物，在园林行业里常常共用一个名字，比如“大叶黄杨”“小叶黄杨”。</li>
        <li><strong>各地叫法不同</strong>：同一种植物在不同地区有不同的名字，同一个名字在不同地区又指不同的植物。</li>
        <li><strong>翻译和借用</strong>：从日文、英文借来的名字，会把原来语言里的误会也一起带进来。</li>
      </ul>

      <h2>怎样不被名字骗：看学名的第一个词</h2>
      <p>最简单可靠的方法是看<strong>学名</strong>。学名由属名和种加词两部分组成，第一个词就是属名。属名相同的植物，一定是同属的近亲：</p>
      <ul>
        <li>冬青卫矛 <i>Euonymus japonicus</i>，冬青 <i>Ilex</i>：属名不同，不是一家。</li>
        <li>柊树 <i>Osmanthus heterophyllus</i>，桂花 <i>Osmanthus fragrans</i>：属名相同，同属近亲。</li>
        <li>花水木 <i>Cornus florida</i>，山茱萸 <i>Cornus officinalis</i>：属名相同，同属近亲。</li>
      </ul>
      <p>属名相同只能说明同属；属名不同时，要再看科和目才能知道远近。本站每个植物页面的标题下都写着学名，页面上方还有从纲到属的完整分类路径，可以一路点上去，看看它的真正“亲戚”是谁。整体关系可以在<Link href="/lineage" className="link">谱系地图</Link>中查看。</p>

      <p>
        相关阅读：<Link href="/articles/apg-classification-changes" className="link">槭树科去哪了？APG 分类体系下“搬了家”的 9 种常见植物</Link>
      </p>
    </>
  );
}
