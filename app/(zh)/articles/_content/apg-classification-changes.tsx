import Link from "next/link";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

const MOVES = [
  { plants: ["acer-palmatum", "acer-buergerianum"], name: "鸡爪槭、三角枫", before: "槭树科（无患子目）", after: "无患子科（无患子目）", kind: "科被合并" },
  { plants: ["ardisia-crenata"], name: "朱砂根", before: "紫金牛科（报春花目）", after: "报春花科（杜鹃花目）", kind: "科被合并，目也变了" },
  { plants: ["camellia-japonica"], name: "山茶", before: "山茶科（山茶目）", after: "山茶科（杜鹃花目）", kind: "科不变，换了目" },
  { plants: ["zelkova-serrata"], name: "榉树", before: "榆科（荨麻目）", after: "榆科（蔷薇目）", kind: "科不变，换了目" },
  { plants: ["pittosporum-tobira"], name: "海桐", before: "海桐花科（蔷薇目）", after: "海桐科（伞形目）", kind: "科不变，换了目" },
  { plants: ["deutzia-gracilis"], name: "姬空木（溲疏属）", before: "虎耳草科（虎耳草目）", after: "绣球科（山茱萸目）", kind: "从大科中拆出" },
  { plants: ["cercidiphyllum-japonicum"], name: "连香树", before: "连香树科（金缕梅目）", after: "连香树科（虎耳草目）", kind: "科不变，换了目" },
  { plants: ["lagerstroemia-indica"], name: "紫薇", before: "千屈菜科（桃金娘目）", after: "千屈菜科（桃金娘目）", kind: "本身没动，石榴等并入同科" },
];

export default function ApgClassificationChanges() {
  return (
    <>
      <p className="article-lead">
        老图鉴把鸡爪槭归入槭树科，本站则写作无患子科，差别来自分类体系的更替。下表列出本站 9 种实拍植物在旧体系和 APG IV 中的位置。</p>

      <h2>位置变化一览</h2>
      <p>
        “旧体系”指多数中文教材和老图鉴采用的恩格勒系统或克朗奎斯特系统；本站采用 APG IV。</p>
      <div className="article-table-wrap">
        <table className="article-table">
          <thead>
            <tr>
              <th>植物</th>
              <th>旧体系</th>
              <th>APG IV</th>
              <th>变化</th>
            </tr>
          </thead>
          <tbody>
            {MOVES.map((m) => (
              <tr key={m.name}>
                <td>
                  {m.plants.length === 2 ? (
                    <>
                      <PlantLink slug={m.plants[0]} />、<PlantLink slug={m.plants[1]} />
                    </>
                  ) : (
                    <PlantLink slug={m.plants[0]}>{m.name}</PlantLink>
                  )}
                </td>
                <td>{m.before}</td>
                <td>{m.after}</td>
                <td>{m.kind}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        变化分三类：整科并入另一科；科保留但改属另一目；大科拆分，成员分入不同谱系。</p>

      <h2>APG 体系</h2>
      <p>
        APG 即被子植物系统发育研究组（Angiosperm Phylogeny Group），由多国植物学家组成，1998 年发表第一版分类，2009 年发表 APG III，2016 年发表现行的第四版（APG IV）。</p>
      <p>
        旧体系主要依据花、果实、叶片等形态特征归类。APG 主要依据 DNA 序列重建亲缘关系，并要求<strong>每个类群包含某一共同祖先的全部后代</strong>（单系群）。若某科实际是从另一科内部分出的一枝，单独成科会使原科不再完整，APG 便将两者合并或重新划分。</p>
      <p>
        APG 只处理被子植物，<PlantLink slug="ginkgo-biloba">银杏</PlantLink>等裸子植物不在其范围内。</p>

      <h2>一、槭树科并入无患子科</h2>
      <p>
        DNA 研究显示，槭属嵌在无患子科内部，与无患子、栾树等同属一个分支。保留槭树科会使无患子科成为非单系群，因此 APG 将槭树科并入无患子科，七叶树科也一并并入。</p>
      <p>
        识别特征不受影响：槭属叶<strong>对生</strong>，果为两翅相连的<strong>双翅果</strong>，两点同时具备即可基本确定为槭属。本站的<PlantLink slug="acer-palmatum" />和<PlantLink slug="acer-buergerianum" />（三角槭）均符合。</p>
      <ArticlePhoto
        file="acer-palmatum/fruit-01.jpg"
        note="鸡爪槭的双翅果。两片果翅相连，成熟后旋转飘落，是槭属最稳定的识别特征。"
      />

      <h2>二、紫金牛科并入报春花科，归入杜鹃花目</h2>
      <p>
        <PlantLink slug="ardisia-crenata" />为常绿小灌木，冬季挂红果；报春花为低矮草本。两者形态差异大，但分子证据显示紫金牛类嵌在报春花科内部，2009 年的 APG III 将紫金牛科并入报春花科。</p>
      <p>
        目一级的变化更大：旧体系的报春花目、山茶目在 APG 中均归入<Link href="/order/ericales" className="link">杜鹃花目</Link>。因此<PlantLink slug="camellia-japonica" />、<PlantLink slug="rhododendron-simsii" />和朱砂根同属一目。三者多为互生单叶，叶缘全缘或具细锯齿，仅凭外形难以判断其亲缘。</p>
      <ArticlePhoto
        file="ardisia-crenata/fruit-01.jpg"
        note="朱砂根的红色核果。APG 体系中与报春花同科，与山茶、杜鹃同目。"
      />

      <h2>三、科不变，目改变</h2>
      <p>
        <strong>榉树：荨麻目 → 蔷薇目。</strong>旧体系中榆科、桑科、荨麻科组成荨麻目。APG 显示它们与蔷薇科同源，取消荨麻目，全部并入<Link href="/order/rosales" className="link">蔷薇目</Link>。<PlantLink slug="zelkova-serrata" />因此与<PlantLink slug="prunus-jamasakura" />、<PlantLink slug="pseudocydonia-sinensis" />同目。榉树花小而不显，这层关系难以从外形看出。</p>
      <ArticlePhoto
        file="zelkova-serrata/leaf-01.jpg"
        note="榉树叶缘具整齐的桃尖形锯齿，侧脉直达齿尖。与山樱同属蔷薇目。"
      />
      <p>
        <strong>海桐：蔷薇目 → 伞形目。</strong>克朗奎斯特系统将海桐花科置于蔷薇目，APG 将其归入<Link href="/order/apiales" className="link">伞形目</Link>，与五加科、伞形科同目。本站的<PlantLink slug="pittosporum-tobira" />（绿篱灌木）和<PlantLink slug="hedera-rhombea" />（攀援藤本）因此同目。</p>
      <ArticlePhoto
        file="pittosporum-tobira/leaf-01.jpg"
        note="海桐叶厚革质，倒卵形，边缘稍向下反卷，常集生枝顶。"
      />
      <p>
        <strong>连香树：金缕梅目 → 虎耳草目。</strong><PlantLink slug="cercidiphyllum-japonicum" />单独成连香树科，旧体系常将其与金缕梅并列。APG 中属虎耳草目，同目还有芍药、枫香等。</p>
      <p>
        <strong>山茶：山茶目 → 杜鹃花目。</strong>见上节。</p>

      <h2>四、大科拆分：溲疏离开虎耳草科</h2>
      <p>
        恩格勒系统的虎耳草科范围很大，包括绣球、溲疏、山梅花、茶藨子等。分子研究表明它们分属几条相距较远的谱系。APG 将绣球、溲疏、山梅花归入绣球科，置于<Link href="/order/cornales" className="link">山茱萸目</Link>；茶藨子归入茶藨子科，留在虎耳草目。</p>
      <p>
        溲疏由此与<PlantLink slug="cornus-florida" />同属山茱萸目，而连香树反而移入虎耳草目。本站的<PlantLink slug="deutzia-gracilis" />为溲疏属，春季开白色小花。</p>
      <ArticlePhoto
        file="deutzia-gracilis/flower-01.jpg"
        note="姬空木（细梗溲疏）的花。溲疏属现归绣球科、山茱萸目。"
      />

      <h2>五、紫薇位置不变，同科成员增加</h2>
      <p>
        <PlantLink slug="lagerstroemia-indica" />在新旧体系中均属千屈菜科、桃金娘目。原先独立的石榴科、菱科、海桑科在 APG 中并入千屈菜科，紫薇、石榴和菱角因此同科。</p>

      <h2>识别旧体系资料</h2>
      <p>中文资料常混用新旧体系。出现以下名称时，资料基本采用旧体系：</p>
      <ul>
        <li>槭树科、七叶树科（APG 中并入无患子科）</li>
        <li>紫金牛科（并入报春花科）</li>
        <li>石榴科（并入千屈菜科）</li>
        <li>荨麻目、山茶目、报春花目（APG 中不再使用）</li>
        <li>把绣球、溲疏放在虎耳草科</li>
      </ul>
      <p>
        旧资料的形态描述仍可使用，科、目归属需对照新体系核对。</p>

      <h2>本站的分类依据</h2>
      <p>
        本站的科、目和演化支均按 APG IV 整理。各植物在谱系树上的位置见<Link href="/lineage" className="link">谱系地图</Link>；植物页面上方的分类路径可链接到同目、同科的其他植物。</p>

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          The Angiosperm Phylogeny Group (2016). An update of the Angiosperm Phylogeny Group classification for the orders and
          families of flowering plants: APG IV. <i>Botanical Journal of the Linnean Society</i> 181: 1–20.
        </li>
        <li>
          The Angiosperm Phylogeny Group (2009). An update of the Angiosperm Phylogeny Group classification for the orders and
          families of flowering plants: APG III. <i>Botanical Journal of the Linnean Society</i> 161: 105–121.
        </li>
        <li>Cronquist, A. (1981). <i>An Integrated System of Classification of Flowering Plants</i>. Columbia University Press.</li>
      </ul>
    </>
  );
}
