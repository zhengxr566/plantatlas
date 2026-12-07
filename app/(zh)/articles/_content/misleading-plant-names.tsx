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
      <p className="article-lead">中文植物名多来自外形、用途或旧俗称，与亲缘关系常不一致。下表对照本站实拍植物的名称联想与实际分类位置。</p>

      <h2>名称与分类对照</h2>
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

      <h2>冬青卫矛：涉及三个目</h2>
      <p><PlantLink slug="euonymus-japonicus" />是城市绿篱的常见植物，园林上多称“大叶黄杨”，本身为卫矛科卫矛属。三者的谱系位置：</p>
      <ul>
        <li><strong>冬青卫矛</strong>：卫矛科，卫矛目，属蔷薇类（rosids）。</li>
        <li><strong>冬青</strong>（冬青属）：冬青科，冬青目，属菊类（asterids）。</li>
        <li><strong>黄杨</strong>（黄杨属）：黄杨科，黄杨目，是真双子叶植物中较早分出的一支。</li>
      </ul>
      <p>冬青卫矛与冬青的关系并不比它与山樱、麻栎的关系更近。“冬青”一名来自常绿、厚而有光泽的叶；“大叶黄杨”一名来自它与黄杨同为对生、耐修剪，常用作绿篱。黄杨科中另有一种中文名也叫“大叶黄杨”（<i>Buxus megistophylla</i>），同名异物，只能靠学名区分。</p>
      <ArticlePhoto file="euonymus-japonicus/leaf-01.jpg" note="冬青卫矛的叶：对生、厚革质、边缘具浅钝锯齿。" />

      <h2>海桐：名为“桐”的树分属多个目</h2>
      <p>中文称“桐”的树多为叶宽大、木材轻软者，分类上相距甚远：</p>
      <ul>
        <li><strong>泡桐</strong>：泡桐科，唇形目。</li>
        <li><strong>梧桐</strong>：锦葵科，锦葵目。</li>
        <li><strong>油桐</strong>：大戟科，金虎尾目。</li>
        <li><strong>海桐</strong>：海桐科，伞形目。</li>
      </ul>
      <p><PlantLink slug="pittosporum-tobira" />为叶集生枝顶的常绿灌木，外形与泡桐、梧桐也不相似。APG 体系中属<Link href="/order/apiales" className="link">伞形目</Link>，与同目的五加科较近，如本站的<PlantLink slug="hedera-rhombea" />。</p>
      <ArticlePhoto file="pittosporum-tobira/leaf-02.jpg" note="海桐的叶：互生而聚生枝顶，倒卵形、全缘，边缘向背面反卷。" />

      <h2>千金榆与榉树</h2>
      <p><PlantLink slug="carpinus-cordata" />名中有“榆”，可能因叶的平行侧脉近似榆树。实为桦木科鹅耳枥属，属<Link href="/order/fagales" className="link">壳斗目</Link>，与<PlantLink slug="quercus-acutissima" />、<PlantLink slug="quercus-glauca" />同目。夏秋下垂、形似啤酒花的果序是鹅耳枥属的特征，榆树没有。</p>
      <p><PlantLink slug="zelkova-serrata" />名中无“榆”，却是榆科植物，与榆树同科不同属。APG 体系中榆科属<Link href="/order/rosales" className="link">蔷薇目</Link>，故榉树与<PlantLink slug="prunus-jamasakura" />同目。</p>
      <ArticlePhoto file="carpinus-cordata/leaf-01.jpg" note="千金榆的果序：膜质果苞层叠，形似啤酒花。榆树无此类果序。" />

      <h2>名称与亲缘一致的例子</h2>
      <ul>
        <li><strong><PlantLink slug="cornus-florida" /></strong>：日文名“ハナミズキ”意为“开花的水木”。水木（灯台树）与花水木同为山茱萸科山茱萸属，叶脉均向叶尖弯成弧形。</li>
        <li><strong><PlantLink slug="osmanthus-heterophyllus" /></strong>：中文别名“刺桂”。与桂花同为木犀科木犀属，初冬开白色小花，香气近似桂花。</li>
        <li><strong><PlantLink slug="camellia-japonica" /></strong>和茶树：同为山茶科山茶属。</li>
      </ul>
      <p>日文中，欧洲的枸骨叶冬青称“西洋柊”（セイヨウヒイラギ），实为冬青属，与柊树不同科；中国的枸骨日文称“柊黐”（ヒイラギモチ）。日文名中的“柊”同样指向两个科。</p>

      <h2>俗名与亲缘不符的来源</h2>
      <ul>
        <li><strong>按外形命名</strong>：叶似冬青、木材似桐、叶脉似榆，即借用其名。外形相似可能只是适应相同环境的结果。</li>
        <li><strong>按用途命名</strong>：同作绿篱、同剪成球形的植物在园林行业常共用名称，如“大叶黄杨”“小叶黄杨”。</li>
        <li><strong>地区差异</strong>：同一植物各地名称不同，同一名称各地所指不同。</li>
        <li><strong>翻译借用</strong>：借自日文、英文的名称会带入原语言中的误称。</li>
      </ul>

      <h2>用学名判断：属名</h2>
      <p>学名由属名和种加词组成，第一个词为属名。属名相同即为同属：</p>
      <ul>
        <li>冬青卫矛 <i>Euonymus japonicus</i>，冬青 <i>Ilex</i>：属名不同。</li>
        <li>柊树 <i>Osmanthus heterophyllus</i>，桂花 <i>Osmanthus fragrans</i>：同属。</li>
        <li>花水木 <i>Cornus florida</i>，山茱萸 <i>Cornus officinalis</i>：同属。</li>
      </ul>
      <p>属名不同时，需再比较科和目才能判断远近。本站植物页面标题下注明学名，上方列出从纲到属的分类路径；整体关系见<Link href="/lineage" className="link">谱系地图</Link>。</p>

      <p>
        相关阅读：<Link href="/articles/apg-classification-changes" className="link">APG 分类体系下科、目归属改变的 9 种常见植物</Link>
      </p>
    </>
  );
}
