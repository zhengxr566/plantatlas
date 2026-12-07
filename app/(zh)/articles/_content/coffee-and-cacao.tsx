import Link from "next/link";
import { ArticleExternalPhoto, PlantLink } from "@/app/components/ArticleBits";

const COMPARE = [
  { label: "学名", coffee: "小粒咖啡 Coffea arabica、中粒咖啡 Coffea canephora 等", cacao: "可可 Theobroma cacao" },
  { label: "科", coffee: "茜草科", cacao: "锦葵科（旧分类为梧桐科）" },
  { label: "目", coffee: "龙胆目（菊类分支）", cacao: "锦葵目（蔷薇类分支）" },
  { label: "原产地", coffee: "非洲（小粒咖啡原产埃塞俄比亚高原）", cacao: "南美洲亚马孙河上游" },
  { label: "植株", coffee: "常绿灌木或小乔木", cacao: "常绿小乔木，耐阴，适合生长在大树下" },
  { label: "花", coffee: "白色、芳香，簇生在叶腋", cacao: "很小，直接开在树干和老枝上" },
  { label: "果实", coffee: "核果，成熟时红色，通常有 2 粒种子", cacao: "大型浆果状荚果，有 20～60 粒种子" },
  { label: "我们用的部分", coffee: "种子（咖啡豆）", cacao: "种子（可可豆）" },
  { label: "主要生物碱", coffee: "咖啡因", cacao: "可可碱，另含少量咖啡因" },
];

export default function CoffeeAndCacao() {
  return (
    <>
      <p className="article-lead">咖啡和巧克力常常被放在一起：都是深褐色，都略带苦味，都会让人提神。但它们来自两种亲缘很远的植物：咖啡来自茜草科的咖啡属，巧克力来自锦葵科的可可。在被子植物的谱系树上，两者分属菊类和蔷薇类两大分支。这篇文章介绍这两种植物的样子、它们在谱系中的位置，以及我们吃到的究竟是植物的哪个部分。</p>

      <h2>先看结论</h2>
      <div className="article-table-wrap">
        <table className="article-table">
          <thead>
            <tr>
              <th></th>
              <th>咖啡</th>
              <th>巧克力（可可）</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.map((row) => (
              <tr key={row.label}>
                <td>{row.label}</td>
                <td>{row.coffee}</td>
                <td>{row.cacao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>共同点只有一个：我们利用的都是<strong>种子</strong>。“咖啡豆”和“可可豆”都叫“豆”，但两者都不是豆科植物。</p>

      <h2>咖啡：茜草科的灌木</h2>
      <p>咖啡属约有一百多种，原产非洲和马达加斯加等地。市面上的咖啡主要来自两种：</p>
      <ul>
        <li><strong>小粒咖啡（阿拉比卡）</strong>：产量最大，风味细腻。原产埃塞俄比亚西南部的高原，适合较凉爽的山地。它是由中粒咖啡和另一种野生咖啡（Coffea eugenioides）杂交形成的四倍体，能够自花授粉。</li>
        <li><strong>中粒咖啡（罗布斯塔）</strong>：原产非洲中西部的低地，耐热、抗病，咖啡因含量大约是小粒咖啡的两倍，多用于速溶咖啡和意式拼配。</li>
      </ul>
      <p>咖啡树是常绿灌木，叶子对生、全缘，表面有光泽。开花时，叶腋里簇生一团团白色小花，香气像茉莉，但几天就会凋谢。</p>
      <ArticleExternalPhoto id="coffea-arabica-flower" alt="小粒咖啡（Coffea arabica）的白色花" note="小粒咖啡的花：白色、芳香，花冠深裂成 5 片，簇生在叶腋。" />
      <p>花谢后结出的果实是<strong>核果</strong>，成熟时由绿变红，因此常被称为“咖啡樱桃”。果肉很薄，里面通常有两粒种子，平的一面相对贴在一起。我们熟悉的咖啡豆，就是去掉果肉、内果皮（羊皮层）和种皮（银皮）之后的种子，烘焙后才变成褐色。偶尔一个果实里只发育出一粒种子，会长成圆形的“圆豆”。</p>
      <ArticleExternalPhoto id="coffea-arabica-fruit" alt="小粒咖啡成熟的果实" note="小粒咖啡的果实：熟透时由红色转为深紫红色。枝上还能看到尚未开放的花蕾。" />

      <h3>咖啡的亲戚：栀子和金鸡纳</h3>
      <p>茜草科是被子植物中最大的科之一，约有一万三千多种。和咖啡同科的植物里，比较熟悉的有庭院里的<PlantLink slug="gardenia-jasminoides">栀子</PlantLink>、提取奎宁的金鸡纳树和作染料的茜草。茜草科植物大多叶子对生，两片叶的叶柄之间有一对<strong>托叶</strong>（称为“柄间托叶”）。看一眼咖啡树的枝条，在每对叶子的基部之间，就能找到这对小小的三角形托叶，这是认出茜草科的好线索。</p>
      <p>茜草科属于<strong>龙胆目</strong>，同目的还有龙胆科和夹竹桃科。在 APG 体系中，龙胆目属于菊类分支，和本站的<PlantLink slug="osmanthus-heterophyllus" />（唇形目）、<PlantLink slug="chrysanthemum-morifolium" />（菊目）在同一个大分支里。</p>

      <h2>巧克力：长在树干上的可可果</h2>
      <p>可可是常绿小乔木，原产南美洲亚马孙河上游。在厄瓜多尔的考古遗址中，发现了约 5300 年前利用可可的痕迹。后来可可传到中美洲，玛雅人和阿兹特克人把可可豆磨碎，做成加了香料的苦味饮料。1753 年，林奈给它取了属名 <i>Theobroma</i>，意思是“神的食物”。今天，世界上一半以上的可可产自西非的科特迪瓦和加纳。</p>
      <p>可可最引人注目的特点是<strong>老茎生花</strong>：花和果实不长在枝梢上，而是直接从树干和粗枝上长出来。这在热带雨林的树木中比较常见，一种解释是，沉重的大果实长在粗壮的树干上更稳固，也方便在林下活动的动物取食和传播种子。</p>
      <ArticleExternalPhoto id="theobroma-cacao-fruit" alt="可可（Theobroma cacao）长在树干上的果实" note="可可的果实直接挂在树干上（老茎生花、老茎结果）。果实长 15～30 厘米，表面有纵向的棱沟。" />
      <p>可可的花很小，直径只有一两厘米，主要靠一种很小的蠓虫传粉。一棵树每年开花成千上万朵，但真正能结成果实的只有很小一部分。</p>
      <ArticleExternalPhoto id="theobroma-cacao-flower" alt="可可的花" note="可可的花：花瓣基部呈兜状，上部伸出细长的匙形片。这样小而结构复杂的花，主要由蠓虫传粉。" />
      <p>一个可可果里有 20～60 粒种子，包在甜而多汁的白色果肉里。在野外，猴子等动物打开果实吃果肉，把苦涩的种子吐掉，种子就这样被传播出去。人类制作巧克力的第一步正是利用这层果肉：把种子连同果肉堆起来<strong>发酵</strong>几天，再晒干、烘焙。发酵和烘焙会产生巧克力特有的香味，而新鲜的可可种子又苦又涩，没有巧克力味。</p>
      <ArticleExternalPhoto id="theobroma-cacao-seeds" alt="可可果和晒干的可可豆" note="可可果和晒干的可可豆。可可豆中约一半的重量是油脂，也就是可可脂。" />
      <p>可可豆中约一半是油脂。研磨后的可可液块可以分离出可可脂和可可粉：可可脂让巧克力在口中融化，可可粉提供颜色和苦味。可可豆含有的主要生物碱是<strong>可可碱</strong>，咖啡因较少。狗代谢可可碱很慢，所以巧克力对狗有毒。</p>

      <h3>可可的亲戚：木槿、榴莲和梧桐</h3>
      <p>老图鉴里，可可属于<strong>梧桐科</strong>。分子研究发现，梧桐科、椴树科、木棉科和传统的锦葵科彼此交错，无法分成各自独立的科，因此 APG 体系把它们合并成一个范围更大的<strong>锦葵科</strong>。这次合并之后，可可的“同科亲戚”包括：</p>
      <ul>
        <li><PlantLink slug="hibiscus-syriacus">木槿</PlantLink>、<PlantLink slug="hibiscus-rosa-sinensis">扶桑</PlantLink>、棉花（原来的锦葵科）；</li>
        <li><PlantLink slug="firmiana-simplex">梧桐</PlantLink>、可乐果（原来的梧桐科；可乐果也含咖啡因，是早期可乐饮料的原料之一）；</li>
        <li>榴莲、木棉、椴树。</li>
      </ul>
      <p>这类科的合并，在<Link href="/articles/apg-classification-changes" className="link">槭树科去哪了？APG 分类体系下“搬了家”的 9 种常见植物</Link>中有更多例子。</p>

      <h2>两种植物在谱系树上相距多远</h2>
      <p>真双子叶植物中，最大的两个分支是<strong>蔷薇类</strong>和<strong>菊类</strong>。可可所在的锦葵目属于蔷薇类，和本站的<PlantLink slug="acer-palmatum" />（无患子目）比较接近；咖啡所在的龙胆目属于菊类。也就是说，咖啡和可可的共同祖先，要一直追溯到真双子叶植物分成这两大分支之前。打个比方，它们之间的距离，比山樱和榉树之间的距离（同属蔷薇目）要远得多。</p>
      <p>再加上茶：茶树是山茶科山茶属，和<PlantLink slug="camellia-japonica" />是同属的近亲，属于杜鹃花目。全世界最常喝的三种含咖啡因饮料，咖啡、茶和可可，分别来自龙胆目、杜鹃花目和锦葵目三个不同的目。</p>

      <h2>咖啡因：三种植物各自“发明”的分子</h2>
      <p>既然亲缘这么远，为什么咖啡、茶和可可都含有咖啡因这类物质？基因组研究给出了一个有意思的答案：咖啡合成咖啡因所用的酶，和茶、可可所用的酶，并不是从共同祖先那里继承来的，而是各自从不同的祖先基因演化而来。也就是说，咖啡因在植物中至少独立演化了两次，可能更多。这是化学层面的<Link href="/articles/lookalikes-convergent-evolution" className="link">趋同演化</Link>。</p>
      <p>咖啡因对植物有什么用？一般认为，它对许多昆虫有毒，能保护叶子和种子不被啃食；落到土壤里的咖啡因还可能抑制周围其他植物的生长。另有研究发现，咖啡花蜜中含有少量咖啡因，能让蜜蜂更容易记住这种花的气味，从而更愿意回来访花。</p>

      <h2>小结</h2>
      <ul>
        <li>咖啡是茜草科咖啡属的灌木，咖啡豆是它红色核果里的种子。</li>
        <li>巧克力来自锦葵科（旧梧桐科）的可可树，可可豆是长在树干上的大果实里的种子。</li>
        <li>两者分属菊类和蔷薇类，亲缘很远；它们共有的苦味和提神作用，来自各自独立演化出的化学防御。</li>
      </ul>
      <p>下次喝咖啡、吃巧克力时，可以想一想：杯子里的是栀子的远房亲戚，嘴里的是木槿的近亲。</p>

      <p className="muted">本文图片均来自 Wikimedia Commons，并在每张图片下注明作者和许可协议。今后本站拍到这些植物后，会替换为实拍照片。</p>
      <p>
        相关阅读：<Link href="/articles/similarity-and-kinship" className="link">长得像，就是近亲吗？为什么不能单凭外观判断谱系</Link>
      </p>
    </>
  );
}
