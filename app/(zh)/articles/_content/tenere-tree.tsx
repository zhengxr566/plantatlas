import TreeLocation from "@/app/components/TreeLocation";
import { ArticleExternalPhoto, PlantLink } from "@/app/components/ArticleBits";

export default function TenereTree() {
  return (
    <>
      <p className="article-lead">“泰内雷之树”（Arbre du Ténéré）曾是尼日尔撒哈拉沙漠泰内雷地区的一棵金合欢，被称为“世界上最孤独的树”，是穿越沙漠的商队的路标。1973 年它被一辆卡车撞倒，残骸现在保存在首都尼亚美的国家博物馆。</p>

      <ArticleExternalPhoto id="story-tenere-tree-museum" alt="尼日尔国家博物馆中保存的泰内雷之树残骸" note="保存在尼亚美国家博物馆专门展棚里的残干。" />

      <h2>树种</h2>
      <p>它是一棵<i>Vachellia tortilis</i> subsp. <i>raddiana</i>（旧名 <i>Acacia raddiana</i>），是一种生长在非洲和中东干旱地区的金合欢。当地图阿雷格人叫它 Techaghert。</p>

      <h2>沙漠中的路标</h2>
      <p>这棵树位于阿加德兹东北约 235 公里处。它原本是一片树林的最后一棵，在从阿加德兹到比尔马运盐的商队路线（Azalai）上，是重要的地标。1939 年一位法国军官记录，商队把它视为禁忌，不会折它的枝条当柴烧。</p>
      <p>常听说“方圆 400 公里内没有别的树”，这个说法并不可靠：它来自一张地图的图例，实际上约 150 公里外的蒂米亚绿洲就有树，北边还有另一棵孤树“迷失之树”（Arbre Perdu）。比较准确的说法是：在一张 1:400 万的地图上，只标出了它和“迷失之树”两棵树。</p>

      <h2>根有多深</h2>
      <p>1938～1939 年冬天，法国军方在树旁挖井，发现它的根一直伸到 33～36 米深的地下水层。这也是它能在沙漠中独自活下来的原因。</p>

      <h2>被撞倒</h2>
      <ul>
        <li><strong>1934 年</strong>：法国民族学家亨利·洛特（Henri Lhote）看到它时，形容它是一棵病恹恹的金合欢。1939 年的照片上它还有两根树干。</li>
        <li><strong>1959 年 11 月</strong>：洛特再次到访，发现它已被卡车撞伤，只剩一根树干和一个树桩。</li>
        <li><strong>1973 年</strong>：被一名利比亚卡车司机撞倒（一般说司机喝了酒，也有资料说是倒车时撞上的；确切日期没有记录）。</li>
        <li><strong>1973 年 11 月 8 日</strong>：残骸运到尼亚美的尼日尔国家博物馆，放在专门的展棚里展出。</li>
      </ul>
      <p>原址后来立起了一座用金属管焊成的树形雕塑作为标志。1974 年，尼日尔还发行过印有这棵树的邮票。</p>

      <h2>怎么认这种金合欢</h2>
      <ul>
        <li><strong>叶</strong>：二回羽状复叶，有 2～10 对羽片，每片羽片有 6～20 对小叶，小叶只有 0.5～2.5 毫米长。</li>
        <li><strong>刺</strong>：成对，长而直的白色刺（1.2～8 厘米，最长可达 10 厘米）和约 5 毫米的短钩刺混生。</li>
        <li><strong>花</strong>：白色到淡黄白色，有香味，聚成直径 0.5～1.1 厘米的小球。</li>
        <li><strong>荚果</strong>：螺旋状扭曲或卷曲；raddiana 亚种的荚果无毛，宽约 6～9 毫米。</li>
      </ul>
      <p>它属于豆科含羞草亚科，和<PlantLink slug="albizia-julibrissin">合欢</PlantLink>的绒球状花和细碎的二回羽状复叶很像。</p>

      <TreeLocation id="tenere-tree" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          Wikipédia（法语）<a href="https://fr.wikipedia.org/wiki/Arbre_du_T%C3%A9n%C3%A9r%C3%A9" className="link" target="_blank" rel="noopener noreferrer">Arbre du Ténéré</a>（坐标、“400 公里”说法的辨析、残骸移交博物馆、纪念雕塑）
        </li>
        <li>
          Wikipedia <a href="https://en.wikipedia.org/wiki/Tree_of_T%C3%A9n%C3%A9r%C3%A9" className="link" target="_blank" rel="noopener noreferrer">Tree of Ténéré</a>（掘井与根深）
        </li>
        <li>
          Cabinet Magazine <a href="https://cabinetmagazine.org/issues/48/connelly.php" className="link" target="_blank" rel="noopener noreferrer">The Tree of Ténéré</a>
        </li>
        <li>
          FAO <a href="https://www.fao.org/4/Q2934E/Q2934E05.htm" className="link" target="_blank" rel="noopener noreferrer">Acacia tortilis</a>（形态特征）
        </li>
      </ul>
    </>
  );
}
