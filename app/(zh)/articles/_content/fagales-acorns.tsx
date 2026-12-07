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
      <p className="article-lead">壳斗目包括壳斗科、桦木科、胡桃科等，风媒传粉，果实多为坚果。本文以本站实拍的麻栎、青冈栎和千金榆为例，说明壳斗与果苞的结构及野外识别特征。</p>

      <h2>壳斗目的组成</h2>
      <p>按 APG 体系，<Link href="/order/fagales" className="link">壳斗目</Link>包含以下各科：</p>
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
      <p>共同特征：</p>
      <ul>
        <li><strong>风媒传粉</strong>：花小，无鲜艳花瓣。雄花排成下垂的<strong>柔荑花序</strong>，雌花更不显眼。</li>
        <li><strong>单性花、雌雄同株</strong>：同一植株分别着生雄花和雌花（杨梅等少数为雌雄异株）。</li>
        <li><strong>果实多为坚果</strong>：一枚种子包于硬壳内，外面常有苞片形成的包被。</li>
      </ul>
      <p>春季树上挂满黄褐色下垂花序时，可初步判断为壳斗目。</p>

      <h2>壳斗</h2>
      <p>橡子底部的碗状结构称<strong>壳斗</strong>，壳斗科、壳斗目由此得名。壳斗由花下的多枚苞片愈合而成，各属形态不同：</p>
      <ul>
        <li><strong>栎属</strong>：碗状，仅包坚果下半部，每壳斗一颗橡子。</li>
        <li><strong>栗属</strong>：完全包被坚果，外密生长刺（栗蓬），内通常有 2～3 颗栗子。</li>
        <li><strong>水青冈属</strong>：外有软刺，成熟时 4 瓣裂开，内有两颗三棱形小坚果。</li>
      </ul>
      <p>板栗的刺壳和橡子的“帽子”是同源结构。</p>

      <h2>栎属的两类：鳞片壳斗与环纹壳斗</h2>
      <p>本站的<PlantLink slug="quercus-acutissima" />和<PlantLink slug="quercus-glauca" />分属栎属的两大类型，最可靠的区别在壳斗表面：</p>
      <ul>
        <li><strong>落叶栎类</strong>（麻栎、栓皮栎、枹栎等）：壳斗外被鳞片。麻栎的鳞片细长、向外反卷。</li>
        <li><strong>常绿青冈类</strong>（青冈栎、小叶青冈等）：壳斗外为<strong>同心环纹</strong>。部分中国资料将此类单列为青冈属（<i>Cyclobalanopsis</i>）。</li>
      </ul>
      <ArticlePhoto file="quercus-glauca/fruit-01.jpg" note="青冈栎的橡子，已从壳斗脱落。卵形，长 1.5～2 厘米；壳斗外有同心环纹。" />
      <p>叶片区别：麻栎叶缘锯齿先端延伸成白色或淡褐色<strong>刺芒</strong>，侧脉笔直平行；青冈栎叶厚而硬，仅上半部有粗锯齿，叶背灰白。果实成熟期：麻栎为开花后第二年秋季，青冈栎为当年。</p>
      <ArticlePhoto file="quercus-acutissima/leaf-01.jpg" note="麻栎的叶：侧脉笔直平行，锯齿先端延伸成刺芒。" />
      <ArticlePhoto file="quercus-glauca/leaf-01.jpg" note="青冈栎的叶：厚革质，仅上半部有粗锯齿。" />

      <h2>千金榆：桦木科的果苞</h2>
      <p><PlantLink slug="carpinus-cordata" />属桦木科，与栎同目不同科。不结橡子，夏秋挂下垂果序：多枚宽大的膜质<strong>果苞</strong>层叠，形似啤酒花，每片果苞内有一颗小坚果。秋季果序干燥后，果苞带小坚果随风散布。</p>
      <p>两科都以苞片包被坚果：壳斗科的苞片愈合成坚硬的壳斗；桦木科的苞片保持叶状或鳞片状，鹅耳枥属中为薄翅状，助果实风播。</p>
      <ArticlePhoto file="carpinus-cordata/leaf-01.jpg" note="千金榆的果序：膜质果苞层叠，每片内有一颗小坚果，秋季干燥后随风散布。" />

      <h2>野外识别要点</h2>
      <p>以下特征同时出现时，多为壳斗目：</p>
      <ol>
        <li><strong>叶互生</strong>，侧脉<strong>笔直平行</strong>，每条侧脉伸入一个锯齿（麻栎、千金榆、板栗均典型）。</li>
        <li>春季有<strong>下垂的柔荑花序</strong>。</li>
        <li>树下有<strong>坚果</strong>：带壳斗的橡子、带刺壳的栗子或带果苞的小坚果。</li>
      </ol>
      <p>平行侧脉并非壳斗目独有。榆科的<PlantLink slug="zelkova-serrata" />叶脉相似，但属蔷薇目，果实小而无壳斗（参见<Link href="/articles/lookalikes-convergent-evolution" className="link">另一篇文章</Link>）。</p>

      <h2>橡子的利用与传播</h2>
      <p>多数栎类橡子富含单宁，生食苦涩，反复浸泡去除单宁后淀粉可食。日本绳文时代遗址出土过大量橡子，朝鲜半岛至今仍有橡子淀粉制作的凉粉。未经处理不宜食用。</p>
      <p>橡子是松鼠、松鸦、野猪等动物的重要越冬食物。松鼠和松鸦有埋藏橡子的习性，未被取食的橡子在他处萌发，栎树借此远距离传播种子。</p>

      <p>
        壳斗目在谱系树上的位置见<Link href="/lineage" className="link">谱系地图</Link>；本站收录的壳斗科植物见<Link href="/family/fagaceae" className="link">壳斗科</Link>页面。
      </p>
    </>
  );
}
