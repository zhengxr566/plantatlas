import Link from "next/link";
import { ArticleExternalPhoto, PlantLink } from "@/app/components/ArticleBits";

const COMPARE = [
  { label: "学名", coffee: "小粒咖啡 Coffea arabica、中粒咖啡 Coffea canephora 等", cacao: "可可 Theobroma cacao" },
  { label: "科", coffee: "茜草科", cacao: "锦葵科（旧分类为梧桐科）" },
  { label: "目", coffee: "龙胆目（菊类分支）", cacao: "锦葵目（蔷薇类分支）" },
  { label: "原产地", coffee: "非洲（小粒咖啡原产埃塞俄比亚高原）", cacao: "南美洲亚马孙河上游" },
  { label: "植株", coffee: "常绿灌木或小乔木", cacao: "常绿小乔木，耐阴，生长于大树下" },
  { label: "花", coffee: "白色、芳香，簇生叶腋", cacao: "很小，直接生于树干和老枝上" },
  { label: "果实", coffee: "核果，成熟时红色，通常含 2 粒种子", cacao: "大型浆果状荚果，含 20～60 粒种子" },
  { label: "利用部位", coffee: "种子（咖啡豆）", cacao: "种子（可可豆）" },
  { label: "主要生物碱", coffee: "咖啡因", cacao: "可可碱，另含少量咖啡因" },
];

export default function CoffeeAndCacao() {
  return (
    <>
      <p className="article-lead">咖啡来自茜草科咖啡属，巧克力来自锦葵科可可属。两者分属真双子叶植物的菊类和蔷薇类两大分支，利用部位都是种子。</p>

      <h2>对照表</h2>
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
      <p>“咖啡豆”和“可可豆”名为“豆”，均非豆科植物。</p>

      <h2>咖啡：茜草科灌木</h2>
      <p>咖啡属一百多种，原产非洲和马达加斯加等地。商品咖啡主要来自两种：</p>
      <ul>
        <li><strong>小粒咖啡（阿拉比卡）</strong>：产量最大，原产埃塞俄比亚西南部高原，适于较凉爽的山地。为中粒咖啡与野生种 Coffea eugenioides 杂交形成的四倍体，可自花授粉。</li>
        <li><strong>中粒咖啡（罗布斯塔）</strong>：原产非洲中西部低地，耐热、抗病，咖啡因含量约为小粒咖啡的两倍，多用于速溶咖啡和意式拼配。</li>
      </ul>
      <p>常绿灌木，叶对生、全缘，表面有光泽。白色小花簇生叶腋，香似茉莉，数日即谢。</p>
      <ArticleExternalPhoto id="coffea-arabica-flower" alt="小粒咖啡（Coffea arabica）的白色花" note="小粒咖啡的花：白色、芳香，花冠深裂为 5 片，簇生叶腋。" />
      <p>果实为<strong>核果</strong>，成熟时由绿变红，俗称“咖啡樱桃”。果肉薄，通常含两粒种子，平面相对。咖啡豆即除去果肉、内果皮（羊皮层）和种皮（银皮）后的种子，烘焙后呈褐色。果实中仅一粒种子发育时形成圆形的“圆豆”。</p>
      <ArticleExternalPhoto id="coffea-arabica-fruit" alt="小粒咖啡成熟的果实" note="小粒咖啡的果实，熟透时由红转为深紫红色。枝上可见未开的花蕾。" />

      <h3>同科植物：栀子、金鸡纳</h3>
      <p>茜草科是被子植物最大的科之一，约一万三千多种，包括<PlantLink slug="gardenia-jasminoides">栀子</PlantLink>、提取奎宁的金鸡纳树和作染料的茜草。茜草科多数叶对生，两叶柄之间有一对<strong>柄间托叶</strong>；咖啡树每对叶基部之间可见这对三角形托叶，是识别茜草科的特征。</p>
      <p>茜草科属<strong>龙胆目</strong>，同目有龙胆科、夹竹桃科。龙胆目属菊类分支，与本站的<PlantLink slug="osmanthus-heterophyllus" />（唇形目）、<PlantLink slug="chrysanthemum-morifolium" />（菊目）同在一个大分支。</p>

      <h2>可可：老茎生花的小乔木</h2>
      <p>常绿小乔木，原产南美洲亚马孙河上游。厄瓜多尔的考古遗址中发现了约 5300 年前利用可可的痕迹。可可后传入中美洲，玛雅人和阿兹特克人将可可豆磨碎制成加香料的苦味饮料。1753 年林奈命名属名 <i>Theobroma</i>，意为“神的食物”。现今世界一半以上的可可产自西非的科特迪瓦和加纳。</p>
      <p>可可<strong>老茎生花</strong>：花和果实直接生于树干和粗枝上，而非枝梢。此现象在热带雨林树木中较常见，一种解释是粗干更能承受沉重的果实，也便于林下动物取食和传播种子。</p>
      <ArticleExternalPhoto id="theobroma-cacao-fruit" alt="可可（Theobroma cacao）长在树干上的果实" note="可可果实直接挂在树干上（老茎生花、老茎结果）。果长 15～30 厘米，表面具纵棱沟。" />
      <p>花直径一两厘米，主要由一种小型蠓虫传粉。每株每年开花数量很多，结实比例很低。</p>
      <ArticleExternalPhoto id="theobroma-cacao-flower" alt="可可的花" note="可可的花：花瓣基部兜状，上部伸出细长匙形片，主要由蠓虫传粉。" />
      <p>每果含 20～60 粒种子，包在甜而多汁的白色果肉中。野外由猴子等动物取食果肉、吐弃苦涩的种子而传播。制作巧克力时，先将种子连同果肉堆积<strong>发酵</strong>数日，再晒干、烘焙；巧克力香味由发酵和烘焙产生，新鲜种子苦涩，无巧克力味。</p>
      <ArticleExternalPhoto id="theobroma-cacao-seeds" alt="可可果和晒干的可可豆" note="可可果和晒干的可可豆。可可豆约一半重量为油脂（可可脂）。" />
      <p>可可豆约一半为油脂。研磨所得可可液块可分离为可可脂和可可粉：前者使巧克力入口即化，后者提供颜色和苦味。主要生物碱为<strong>可可碱</strong>，咖啡因较少。狗代谢可可碱很慢，因此巧克力对狗有毒。</p>

      <h3>同科植物：木槿、榴莲、梧桐</h3>
      <p>可可在旧体系中属梧桐科，APG 将梧桐科、椴树科、木棉科并入广义<strong>锦葵科</strong>（详见<Link href="/articles/apg-classification-changes" className="link">APG 分类体系下科、目归属改变的 9 种常见植物</Link>）。同科植物包括：</p>
      <ul>
        <li><PlantLink slug="hibiscus-syriacus">木槿</PlantLink>、<PlantLink slug="hibiscus-rosa-sinensis">扶桑</PlantLink>、棉花（原锦葵科）；</li>
        <li><PlantLink slug="firmiana-simplex">梧桐</PlantLink>、可乐果（原梧桐科；可乐果也含咖啡因，是早期可乐饮料的原料之一）；</li>
        <li>榴莲、木棉、椴树。</li>
      </ul>

      <h2>谱系距离</h2>
      <p>真双子叶植物最大的两个分支是<strong>蔷薇类</strong>和<strong>菊类</strong>。可可所在的锦葵目属蔷薇类，与本站的<PlantLink slug="acer-palmatum" />（无患子目）较近；咖啡所在的龙胆目属菊类。两者的共同祖先须追溯到这两大分支分化之前，比同属蔷薇目的山樱与榉树远得多。</p>
      <p>茶树为山茶科山茶属，与<PlantLink slug="camellia-japonica" />同属，归杜鹃花目。咖啡、茶、可可三种主要含咖啡因饮料分别来自龙胆目、杜鹃花目和锦葵目。</p>

      <h2>咖啡因的独立起源</h2>
      <p>基因组研究表明，咖啡合成咖啡因所用的酶与茶、可可所用的酶并非继承自共同祖先，而是由不同的祖先基因分别演化而来。咖啡因在植物中至少独立起源两次，属化学层面的<Link href="/articles/lookalikes-convergent-evolution" className="link">趋同演化</Link>。</p>
      <p>咖啡因对许多昆虫有毒，可保护叶片和种子免遭取食；进入土壤的咖啡因可能抑制周围植物生长。另有研究发现，咖啡花蜜中的少量咖啡因能增强蜜蜂对该花气味的记忆，提高回访率。</p>

      <p className="muted">本文图片均来自 Wikimedia Commons，每张图片下注明作者和许可协议。本站拍到这些植物后将替换为实拍照片。</p>
      <p>
        相关阅读：<Link href="/articles/similarity-and-kinship" className="link">外观相似不能单独证明亲缘：形态与谱系的关系</Link>
      </p>
    </>
  );
}
