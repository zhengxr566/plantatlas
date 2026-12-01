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
        翻开一本老图鉴，鸡爪槭属于“槭树科”；打开本站的鸡爪槭页面，写的却是“无患子科”。这不是写错了，而是植物分类体系换了一代。这篇文章用本站拍到的 9 种植物，讲清楚它们在新体系里搬到了哪里，以及为什么要搬。</p>

      <h2>先说结论：哪些植物“搬了家”</h2>
      <p>
        下表左边是很多中文教材和老图鉴里的位置（多出自恩格勒系统或克朗奎斯特系统），右边是本站采用的 APG IV 体系中的位置。</p>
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
        可以看到，变化大致分三种：整个科被并进别的科；科还在，但被挪到了另一个目；原来的大科被拆开，成员分到不同的地方。</p>

      <h2>APG 是什么，为什么要改</h2>
      <p>
        APG 是“被子植物系统发育研究组”（Angiosperm Phylogeny Group）的缩写。这个由多国植物学家组成的小组在 1998 年发表了第一版分类，之后根据新的研究不断修订，目前通用的是 2016 年发表的第四版（APG IV）。</p>
      <p>
        旧体系主要根据花、果实、叶片等外形特征来归类，难免受到“长得像”的干扰。APG 则主要依据 DNA 序列重建植物之间的亲缘关系，并坚持一个原则：<strong>一个类群必须包含某个共同祖先的全部后代</strong>（即“单系群”）。如果一个科只是从另一个科内部分出来的一枝，把它单独成科，就会让原来那个科变得残缺不全——这种情况在 APG 里就要合并或者调整。</p>
      <p>
        需要注意的是，APG 只处理被子植物（开花植物）。<PlantLink slug="ginkgo-biloba">银杏</PlantLink>这类裸子植物不在它的范围内。</p>

      <h2>一、槭树科并入无患子科</h2>
      <p>
        这是变化中最常被问到的一个。DNA 研究发现，槭属并不是在无患子科之外独立演化的一支，而是嵌在无患子科内部，和无患子、栾树等植物共同组成一个家族。如果继续保留槭树科，无患子科就不再是一个完整的类群。于是 APG 把槭树科并入了无患子科，七叶树所在的七叶树科也一起并了进来。</p>
      <p>
        好在分类的变化并不影响野外识别。槭属植物依然很好认：叶子<strong>对生</strong>，果实是两片翅连在一起的<strong>双翅果</strong>。这两点同时满足，基本就可以确定是槭属了。本站的<PlantLink slug="acer-palmatum" />和<PlantLink slug="acer-buergerianum" />（三角槭）都是如此。</p>
      <ArticlePhoto
        file="acer-palmatum/fruit-01.jpg"
        note="鸡爪槭的双翅果。两片果翅连在一起，成熟后旋转着飘落，这是槭属最稳定的识别特征。"
      />

      <h2>二、紫金牛科并入报春花科，整个目搬进杜鹃花目</h2>
      <p>
        <PlantLink slug="ardisia-crenata" />是常绿小灌木，冬天挂满红果；报春花科的代表报春花则是低矮的草本。两者外形差别很大，但分子证据显示，紫金牛类植物嵌在报春花科内部。2009 年发表的 APG III 把紫金牛科并入了报春花科。</p>
      <p>
        更大的变化在目这一级：旧体系中的报春花目、山茶目，在 APG 中都归入了<Link href="/order/ericales" className="link">杜鹃花目</Link>。所以在本站的谱系里，<PlantLink slug="camellia-japonica" />、<PlantLink slug="rhododendron-simsii" />和朱砂根成了同一个目的“亲戚”。它们的叶子大多是全缘或细锯齿的单叶、互生，但单靠外形很难想到它们关系这么近。</p>
      <ArticlePhoto
        file="ardisia-crenata/fruit-01.jpg"
        note="朱砂根的红色核果。按 APG 体系，它和报春花同科，和山茶、杜鹃同目。"
      />

      <h2>三、科没变，却换了目</h2>
      <p>有些植物的科名没变，但所在的目变了。这类变化最容易被忽略。</p>
      <p>
        <strong>榉树：荨麻目 → 蔷薇目。</strong>旧体系中，榆科、桑科、荨麻科组成荨麻目。APG 发现它们和蔷薇科同出一源，于是取消荨麻目，全部并入<Link href="/order/rosales" className="link">蔷薇目</Link>。结果是，<PlantLink slug="zelkova-serrata" />和开着大花的<PlantLink slug="prunus-jamasakura" />、<PlantLink slug="pseudocydonia-sinensis" />成了同目植物。榉树的花很小、不起眼，这层关系从外形上几乎看不出来。</p>
      <ArticlePhoto
        file="zelkova-serrata/leaf-01.jpg"
        note="榉树的叶子：叶缘有整齐的桃尖形锯齿，侧脉直达齿尖。它和山樱同属蔷薇目。"
      />
      <p>
        <strong>海桐：蔷薇目 → 伞形目。</strong>克朗奎斯特系统把海桐花科放在蔷薇目，APG 则把它放进了<Link href="/order/apiales" className="link">伞形目</Link>，和五加科、伞形科同目。本站的<PlantLink slug="pittosporum-tobira" />和<PlantLink slug="hedera-rhombea" />因此成了“同目亲戚”：一个是修剪成球的绿篱灌木，一个是爬墙的藤本。</p>
      <ArticlePhoto
        file="pittosporum-tobira/leaf-01.jpg"
        note="海桐的叶子：厚革质，倒卵形，边缘稍向下反卷，常集生在枝顶。"
      />
      <p>
        <strong>连香树：金缕梅目 → 虎耳草目。</strong><PlantLink slug="cercidiphyllum-japonicum" />单独成科（连香树科），旧体系常把它和金缕梅放在一起。APG 中它属于虎耳草目，这个目里还有芍药、枫香等外形差异很大的植物。</p>
      <p>
        <strong>山茶：山茶目 → 杜鹃花目。</strong>前面已经提到，山茶科现在属于杜鹃花目。</p>

      <h2>四、大科被拆开：溲疏离开了虎耳草科</h2>
      <p>
        在恩格勒系统中，虎耳草科是一个范围很大的科，绣球、溲疏、山梅花、茶藨子都放在里面。分子研究表明，这些植物其实分属几条相距很远的谱系。APG 把它们拆开：绣球、溲疏、山梅花归入绣球科，放在<Link href="/order/cornales" className="link">山茱萸目</Link>；茶藨子归入茶藨子科，留在虎耳草目。</p>
      <p>
        有意思的是，搬出虎耳草科的溲疏，现在和<PlantLink slug="cornus-florida" />同属山茱萸目；而前面讲的连香树，反而搬进了虎耳草目。本站拍到的<PlantLink slug="deutzia-gracilis" />就是溲疏属植物，春天开满白色小花。</p>
      <ArticlePhoto
        file="deutzia-gracilis/flower-01.jpg"
        note="姬空木（细梗溲疏）的花。溲疏属现在归入绣球科、山茱萸目。"
      />

      <h2>五、紫薇没动，但多了新邻居</h2>
      <p>
        <PlantLink slug="lagerstroemia-indica" />一直属于千屈菜科、桃金娘目，在 APG 中位置不变。变化的是它的“邻居”：原来独立的石榴科、菱科、海桑科都被并入了千屈菜科。所以按现在的分类，紫薇、石榴和菱角是同科植物。</p>

      <h2>查资料时怎么判断用的是哪套体系</h2>
      <p>中文资料常常新旧体系混用。看到下面这些名称，基本可以判断资料用的是旧体系：</p>
      <ul>
        <li>槭树科、七叶树科（APG 中并入无患子科）</li>
        <li>紫金牛科（并入报春花科）</li>
        <li>石榴科（并入千屈菜科）</li>
        <li>荨麻目、山茶目、报春花目（APG 中不再使用）</li>
        <li>把绣球、溲疏放在虎耳草科</li>
      </ul>
      <p>
        旧资料里的形态描述依然很有价值，只是科、目的归属需要对照新体系核对一下。</p>

      <h2>分类变了，对认植物有什么用</h2>
      <p>
        在公园里认一棵树，靠的仍然是叶形、叶序、树皮和果实这些看得见的特征，分类体系换了，这些特征不会变。但谱系能帮我们理解两件事：<strong>长得像的不一定是近亲</strong>，<strong>长得不像的也可能是近亲</strong>。榉树和山樱、海桐和常春藤，就是后一种情况的好例子。</p>
      <p>
        本站的科、目和演化支全部按 APG IV 整理。可以在<Link href="/lineage" className="link">谱系地图</Link>里看到这些植物在整棵谱系树上的位置，也可以从每种植物页面上方的分类路径点进去，看看同一个目、同一个科里还有哪些植物。</p>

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
