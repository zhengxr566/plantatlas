import Link from "next/link";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

const CASES = [
  { pair: "荷花与睡莲", looks: "都长在水里，浮叶圆形，花大而美", really: "荷花是莲科（山龙眼目），和悬铃木同目；睡莲是睡莲科，属于最早分化的被子植物之一" },
  { pair: "仙人掌与多肉大戟", looks: "肉质柱状茎，叶退化，满身是刺", really: "仙人掌科属于石竹目，大戟属于金虎尾目" },
  { pair: "柊树与枸骨", looks: "叶厚，叶缘带硬刺", really: "柊树是木犀科（唇形目），枸骨是冬青科（冬青目）" },
  { pair: "山樱与榉树", looks: "一个满树繁花，一个花小得几乎看不见", really: "同属蔷薇目" },
  { pair: "鸡爪槭与荔枝", looks: "一个是掌状裂叶的落叶树，一个是羽状复叶的常绿果树", really: "同属无患子科" },
];

export default function SimilarityAndKinship() {
  return (
    <>
      <p className="article-lead">本文的论点：<strong>外观相似可以提出“两者可能近缘”的假设，但不能单独证明谱系位置相近</strong>。以下先说明相似性作为证据的合理之处，再列出四点限制，最后讨论分子证据与形态比较的区别。</p>

      <h2>相似性作为证据的合理之处</h2>
      <p>性状经遗传传递，亲缘越近，共有性状通常越多。DNA 测序出现之前的两百多年里，植物分类完全依靠形态；用分子数据检验后，许多当时建立的类群依然成立，菊科、豆科、伞形科等以花果特征定义的大科基本得到分子研究支持。</p>
      <p>本站的例子：<PlantLink slug="acer-palmatum" />和<PlantLink slug="acer-buergerianum" />叶形差别较大，但都结<strong>双翅果</strong>，据此可归入槭属。<PlantLink slug="prunus-jamasakura" />和<PlantLink slug="pseudocydonia-sinensis" />花均为 5 瓣、雄蕊多数，同属蔷薇科。</p>
      <ArticlePhoto file="acer-palmatum/fruit-01.jpg" note="鸡爪槭的双翅果（叶间浅绿色、带两片翅的果实）。槭属各种叶形差别大，翅果高度一致。" />
      <p>因此问题不在于相似性本身，而在于<strong>仅凭</strong>外观相似下结论。</p>

      <h2>限制一：相似可以独立产生</h2>
      <p>亲缘较远的植物在相同环境压力下可演化出相似形态，即<strong>趋同演化</strong>。下表前三行均属此类：</p>
      <div className="article-table-wrap">
        <table className="article-table">
          <thead>
            <tr>
              <th>植物</th>
              <th>外观</th>
              <th>实际的谱系</th>
            </tr>
          </thead>
          <tbody>
            {CASES.map((c) => (
              <tr key={c.pair}>
                <td>{c.pair}</td>
                <td>{c.looks}</td>
                <td>{c.really}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>荷花与睡莲中文名仅差一字，过去常被置于同一科。分子研究显示荷花与悬铃木、南半球的山龙眼近缘；两者的相似来自水生生活方式。</p>
      <ArticlePhoto file="osmanthus-heterophyllus/leaf-01.jpg" note="柊树的刺齿叶。叶缘带刺在木犀科、冬青科、小檗科等多个类群中独立出现。" />
      <p>更多例子见<Link href="/articles/lookalikes-convergent-evolution" className="link">长得像不等于亲戚：柊树与枸骨、常春藤与爬山虎的趋同演化</Link>。</p>

      <h2>限制二：近亲可以差异很大</h2>
      <p>若“相似即近亲”成立，“不相似即非近亲”也应成立，但上表后两行是反例：<PlantLink slug="prunus-jamasakura" />与<PlantLink slug="zelkova-serrata" />同属蔷薇目，<PlantLink slug="acer-palmatum" />与荔枝、龙眼、七叶树同属无患子科；<PlantLink slug="camellia-japonica" />、<PlantLink slug="rhododendron-simsii" />和<PlantLink slug="ardisia-crenata" />同属杜鹃花目，<PlantLink slug="pittosporum-tobira" />（灌木）和<PlantLink slug="hedera-rhombea" />（藤本）同属伞形目（详见<Link href="/articles/apg-classification-changes" className="link">APG 分类变化一文</Link>）。</p>
      <p>分化后的各支适应不同的生活方式，形态可大幅改变。风媒的榉树不需要大花，虫媒的樱花需要醒目的花瓣。</p>
      <ArticlePhoto file="pseudocydonia-sinensis/fruit-01.jpg" note="榠楂的果实。与山樱、榉树同属蔷薇目，外观差异很大。" />

      <h2>限制三：同源相似未必说明更近</h2>
      <p>即使相似确实来自共同祖先，仍需确定该性状是<strong>哪一级祖先</strong>留下的。</p>
      <p>动物学中的例子：鳄鱼和蜥蜴均四肢爬行、身被鳞片，外观上比鳄鱼与鸟更相似，但鳄鱼与鸟才是更近的亲缘类群。鳞片和爬行姿态是更古老祖先的性状，鳄鱼和蜥蜴只是共同保留了它。<strong>共同保留的祖征不能证明两者更近</strong>。</p>
      <p>植物中的例子是“双子叶植物”。旧教科书将被子植物分为单子叶和双子叶两大类，但两片子叶是被子植物祖先原有的性状，单子叶植物是从中分出的一支。樟树、木兰与菊花、山樱都有两片子叶，并不构成一个自然类群。APG 体系因此不再使用“双子叶植物”，而分出木兰类、真双子叶植物等分支。</p>
      <p>能说明亲缘的是<strong>后来新出现、由一群后代共同继承的性状</strong>，即“共有衍征”。例如真双子叶植物的花粉通常具三条萌发沟（三沟花粉），这一性状在其共同祖先中才出现，可用于界定该分支。</p>

      <h2>限制四：外观判断本身不稳定</h2>
      <p>人判断相似时多依据最显眼的部位，即叶形、叶色、株形，而这些最易受环境和发育阶段影响。</p>
      <ul>
        <li><strong>同一植株上的叶可不同</strong>：柊树成年后上部枝条为无刺全缘叶；常春藤属攀援枝常生裂叶，开花枝生不裂叶。</li>
        <li><strong>比较部位不同，结论相反</strong>：<PlantLink slug="carpinus-cordata" />的叶脉与榉树相似，果序却由层叠的果苞组成，属桦木科，与榛、桦同科；榉树属榆科。</li>
        <li><strong>“相似”没有统一标准</strong>：比较叶、花还是树形，得到的“最相似”植物各不相同。18 世纪林奈按雄蕊数目分纲，便于使用，但把许多不相关的植物归在一起，后被更自然的分类取代。</li>
      </ul>
      <ArticlePhoto file="carpinus-cordata/leaf-01.jpg" note="千金榆的果序：多片果苞层叠。叶脉似榉树，果实显示其属桦木科。" />
      <ArticlePhoto file="zelkova-serrata/leaf-02.jpg" note="榉树的叶：侧脉平行、直达锯齿，与千金榆相似，属蔷薇目榆科。" />

      <h2>反驳：DNA 比较也是比较相似</h2>
      <p>分子系统学同样比较序列的相似程度，与比较外观的区别有三点：</p>
      <ol>
        <li><strong>数量</strong>：可比较的形态性状通常只有几十个，DNA 可比较成千上万个位点，个别位点的偶然相似被大量数据稀释。</li>
        <li><strong>可检验</strong>：分子研究基于明确的演化模型计算，结果可重复，并可用不同基因相互验证。</li>
        <li><strong>区分祖征与衍征</strong>：系统发育分析的核心是区分共同保留的古老性状和共有的新性状，而非统计相同性状的数目。</li>
      </ol>
      <p>DNA 分析也会出错，例如演化速率特别快的类群可能被错误地聚在一起。现代分类让形态与分子数据相互检验：形态提出假设，分子数据检验；分子结果与预期不符时，再回头审视形态中被忽略的性状。</p>

      <h2>结论</h2>
      <p><strong>不能单凭外观相似判断谱系位置相近。</strong>相似可能来自趋同，近亲可能差异很大，同源相似可能只是祖征保留，而外观判断本身不稳定。实际鉴定时，应将“相似”作为待检验的假设，寻找多个相互独立的性状是否同时一致，并以基于分子研究的分类体系核对。</p>
      <p>本站分类按 APG 体系整理，相似而不近缘、近缘而不相似的植物在<Link href="/lineage" className="link">谱系地图</Link>中均可查到。</p>

      <p>
        相关阅读：<Link href="/articles/misleading-plant-names" className="link">中文名与亲缘不符的植物：冬青卫矛、海桐、千金榆与榉树</Link>
      </p>
    </>
  );
}
