import Link from "next/link";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

const FAMILIES = [
  { family: "壳斗科", examples: "栎（橡树）、青冈、栗、锥（栲）、柯、水青冈", fruit: "坚果的基部或全部包在“壳斗”里" },
  { family: "桦木科", examples: "桦、桤木、榛、鹅耳枥、千金榆", fruit: "小坚果藏在叶状或鳞片状的果苞里" },
  { family: "胡桃科", examples: "核桃、山核桃、枫杨", fruit: "核果状或带翅的坚果" },
  { family: "杨梅科", examples: "杨梅", fruit: "多汁的核果" },
  { family: "木麻黄科", examples: "木麻黄", fruit: "小坚果聚成球果状" },
];

export default function FagalesAcorns() {
  return (
    <>
      <p className="article-lead">秋天在公园里捡到的橡子，来自哪些树？橡子外面那个“小帽子”又是什么？这篇文章从本站拍到的麻栎、青冈栎和千金榆说起，介绍它们所在的壳斗目：一个靠风传粉、以坚果为果实的大家族，以及怎样从叶子、果实分辨其中的几类树。</p>

      <h2>壳斗目：核桃、板栗、橡树、桦树是一家</h2>
      <p>按 APG 体系，<Link href="/order/fagales" className="link">壳斗目</Link>包含下面这些科，日常生活中熟悉的很多“坚果树”都在里面：</p>
      <div className="article-table-wrap">
        <table className="article-table">
          <thead>
            <tr>
              <th>科</th>
              <th>常见的属</th>
              <th>果实</th>
            </tr>
          </thead>
          <tbody>
            {FAMILIES.map((f) => (
              <tr key={f.family}>
                <td>{f.family}</td>
                <td>{f.examples}</td>
                <td>{f.fruit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>它们看起来千差万别，但有几个共同点：</p>
      <ul>
        <li><strong>靠风传粉</strong>：花很小、没有鲜艳的花瓣。雄花排成长长下垂的<strong>柔荑花序</strong>，春天风一吹，花粉就飘散开来。雌花更不起眼。</li>
        <li><strong>雌雄同株、单性花</strong>：一棵树上分别长着雄花和雌花（杨梅等少数例外，雌雄异株）。</li>
        <li><strong>果实多为坚果</strong>：一枚种子包在硬壳里，外面常有苞片形成的“包装”。</li>
      </ul>
      <p>这一点有个很实际的用处：春天看到树上挂满黄褐色、像毛毛虫一样下垂的花序，就可以先猜它是壳斗目的树。</p>

      <h2>橡子的“小帽子”：壳斗</h2>
      <p>橡子底部那个碗状的“帽子”叫<strong>壳斗</strong>，壳斗科、壳斗目的名字就来自它。壳斗由花下面的许多苞片愈合而成，在不同的属里形状差别很大：</p>
      <ul>
        <li><strong>栎属</strong>：壳斗呈碗状，只包住坚果的下半部，一个壳斗里一颗橡子。</li>
        <li><strong>栗属</strong>：壳斗完全包住坚果，外面长满长刺，就是板栗的“刺球”（栗蓬），里面通常有 2～3 颗栗子。</li>
        <li><strong>水青冈属</strong>：壳斗外有软刺，成熟时 4 瓣裂开，里面是两颗三棱形的小坚果。</li>
      </ul>
      <p>所以，板栗的刺壳和橡子的小帽子，其实是同一种结构。</p>

      <h2>栎属的两大类：看壳斗外面是鳞片还是环纹</h2>
      <p>同是栎属，本站拍到的<PlantLink slug="quercus-acutissima" />和<PlantLink slug="quercus-glauca" />代表了两大类型。区分它们最可靠的特征，就是壳斗的表面：</p>
      <ul>
        <li><strong>落叶的栎类</strong>（麻栎、栓皮栎、枹栎等）：壳斗外面覆盖着鳞片。麻栎的鳞片细长、向外反卷，像一圈刺毛。</li>
        <li><strong>常绿的青冈类</strong>（青冈栎、小叶青冈等）：壳斗外面是一圈圈<strong>同心环纹</strong>。中国的一些资料把这一类单独列为青冈属（<i>Cyclobalanopsis</i>）。</li>
      </ul>
      <ArticlePhoto file="quercus-glauca/fruit-01.jpg" note="青冈栎的橡子，已经从壳斗中脱落。橡子卵形，长 1.5～2 厘米；留在树上的壳斗外面有一圈圈同心环纹。" />
      <p>叶子也能帮忙。麻栎的叶缘锯齿尖端延伸成白色或淡褐色的<strong>刺芒</strong>，侧脉笔直平行；青冈栎的叶厚而硬，只有上半部有粗锯齿，叶背灰白。另外，麻栎的橡子要到开花后第二年秋天才成熟，青冈栎则是当年成熟。</p>
      <ArticlePhoto file="quercus-acutissima/leaf-01.jpg" note="麻栎的叶：侧脉笔直平行，锯齿尖端延伸成刺芒。" />
      <ArticlePhoto file="quercus-glauca/leaf-01.jpg" note="青冈栎的叶：厚革质，只有上半部有粗锯齿。" />

      <h2>千金榆：同目不同科的“啤酒花”</h2>
      <p><PlantLink slug="carpinus-cordata" />属于桦木科，和栎树同目不同科。它不结橡子，而是在夏秋挂满一串串下垂的果序：许多宽大的膜质<strong>果苞</strong>层层叠起，像啤酒花，每片果苞里藏着一颗小坚果。秋天果序变干，果苞带着小坚果随风飘散。</p>
      <p>把壳斗科和桦木科放在一起看，就能理解两者的分别：同样是用苞片包装坚果，壳斗科把苞片愈合成坚硬的壳斗；桦木科的苞片则保持叶状或鳞片状，在鹅耳枥属里长成薄薄的“翅膀”，帮助果实随风传播。</p>
      <ArticlePhoto file="carpinus-cordata/leaf-01.jpg" note="千金榆的果序：宽大的膜质果苞层层叠起，每片果苞里藏着一颗小坚果。秋天变干后，果苞带着小坚果随风飘散。" />

      <h2>怎样一眼看出壳斗目</h2>
      <p>在野外，下面几个特征同时出现时，就很可能是壳斗目的树：</p>
      <ol>
        <li><strong>叶互生</strong>，侧脉<strong>笔直平行</strong>，每条侧脉伸到一个锯齿里（麻栎、千金榆、板栗都很典型）。</li>
        <li>春天挂着<strong>下垂的柔荑花序</strong>。</li>
        <li>树下能捡到<strong>坚果</strong>：带壳斗的橡子、带刺壳的栗子、带果苞的小坚果。</li>
      </ol>
      <p>不过要注意，平行侧脉并不是壳斗目独有的。榆科的<PlantLink slug="zelkova-serrata" />也有类似的叶脉，但它属于蔷薇目，果实很小、没有壳斗。这类“撞衫”在<Link href="/articles/lookalikes-convergent-evolution" className="link">另一篇文章</Link>里有专门介绍。</p>

      <h2>橡子能吃吗</h2>
      <p>大多数栎类的橡子含有大量单宁，生吃又苦又涩。但经过反复浸泡、去除单宁之后，橡子的淀粉是可以食用的：日本绳文时代的遗址里出土过大量橡子，朝鲜半岛至今还有用橡子淀粉做的凉粉。不过对我们来说，在公园里捡橡子还是当作观察和玩耍的材料比较好，不建议自行加工食用。</p>
      <p>在野外，橡子是松鼠、松鸦、野猪等动物重要的过冬食物。松鼠和松鸦有把橡子埋起来储存的习性，没被吃掉的那些就在别处发芽，栎树也借此把种子带到了远处。</p>

      <p>
        想看壳斗目在整棵谱系树上的位置，可以打开<Link href="/lineage" className="link">谱系地图</Link>；本站收录的壳斗科植物见<Link href="/family/fagaceae" className="link">壳斗科</Link>页面。
      </p>
    </>
  );
}
