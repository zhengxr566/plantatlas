import TreeLocation from "@/app/components/TreeLocation";
import { ArticleExternalPhoto, PlantLink } from "@/app/components/ArticleBits";

export default function SriMahaBodhi() {
  return (
    <>
      <p className="article-lead">斯里兰卡古都阿努拉德普勒的“室利摩诃菩提树”（Jaya Sri Maha Bodhi）是一棵菩提树（<i>Ficus religiosa</i>），相传是从佛陀悟道的那棵菩提树上取来的枝条长成的。吉尼斯世界纪录把它列为“已知种植年代最早的人工栽种树木”。</p>

      <ArticleExternalPhoto id="story-sri-maha-bodhi" alt="阿努拉德普勒的室利摩诃菩提树" note="树下围着镀金栏杆，挂着佛教旗。" />

      <h2>传说与年代</h2>
      <p>据斯里兰卡的编年史《大史》（Mahāvaṃsa）记载，印度阿育王的女儿僧伽蜜多（Sanghamitta）把菩提伽耶（Bodh Gaya）那棵菩提树南侧的一根枝条带到斯里兰卡，由天爱帝须王种在这里。</p>
      <p>种植年代通常说是公元前 288 年，也有资料写公元前 236 年，可以稳妥地说是“公元前 3 世纪”。要注意的是：这个年代只来自《大史》，而《大史》写成于公元 5～6 世纪，比事件晚了约 800 年；这棵树本身并没有做过科学测年。吉尼斯的“2,300 年”也是根据这个传统年代算出来的。</p>

      <h2>后来的经历</h2>
      <ul>
        <li><strong>防护</strong>：树长在约 6.5 米高的台地上。现在有 10 根镀金的铁柱撑着枝条，周围有两道镀金栏杆。</li>
        <li><strong>损伤</strong>：1907 年和 1911 年暴风雨折断过枝条，1929 年有人砍下一根枝条。</li>
        <li><strong>1985 年 5 月 14 日</strong>：泰米尔猛虎组织的枪手袭击了阿努拉德普勒的汽车站和这处圣地，约 146 人遇难，大多是朝拜者。</li>
        <li><strong>2023 年</strong>：网上流传“5G 信号伤害圣树”的谣言，政府的专家组调查后确认当地并没有 5G 信号。</li>
      </ul>

      <h2>印度那棵“母树”</h2>
      <p>菩提伽耶的原树据传多次遭到破坏。19 世纪考古学家坎宁安记录它已严重腐朽，1876 年残存部分在风暴中倒下，1881 年他在附近种了一棵新树。有资料说这棵新树是从斯里兰卡这棵树取来的，但坎宁安本人的著作提到当地已有从原树培育的幼树，所以这一说法并不确定。</p>

      <h2>怎么认菩提树</h2>
      <ul>
        <li><strong>叶</strong>：宽卵形到心形，长 5～20 厘米，先端有一条细长的“滴水尖”，长 2～5 厘米。</li>
        <li><strong>叶柄</strong>：很长（2.5～12 厘米），所以叶子在微风中也会颤动。</li>
        <li><strong>果</strong>：无柄的小“榕果”，每个叶腋 1～2 个，直径 0.5～1 厘米，熟时紫黑色。</li>
        <li><strong>树皮</strong>：灰色、光滑，折断处流出白色乳汁。</li>
      </ul>
      <p>菩提树是桑科榕属植物，和<PlantLink slug="ficus-microcarpa">榕树</PlantLink>、<PlantLink slug="ficus-carica">无花果</PlantLink>、<PlantLink slug="ficus-elastica">橡皮树</PlantLink>同属。它们的“果实”其实是内部长满小花的隐头花序，要靠专门的榕小蜂钻进去传粉。</p>

      <TreeLocation id="sri-maha-bodhi" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          Guinness World Records <a href="https://www.guinnessworldrecords.com/world-records/oldest-known-human-planted-tree" className="link" target="_blank" rel="noopener noreferrer">Oldest known human-planted tree</a>
        </li>
        <li>
          《大史》第 19 章 <a href="http://mahavamsa.org/mahavamsa/original-version/19-coming-bodhi-tree/" className="link" target="_blank" rel="noopener noreferrer">The Coming of the Bodhi Tree</a>（英译）
        </li>
        <li>
          Al Jazeera (2023-06-07) <a href="https://www.aljazeera.com/news/2023/6/7/row-around-sri-lankas-holiest-tree-shows-how-fake-news-travels" className="link" target="_blank" rel="noopener noreferrer">Row around Sri Lanka&apos;s holiest tree</a>（支柱、栏杆和 5G 谣言）
        </li>
        <li>
          Wikipedia <a href="https://en.wikipedia.org/wiki/Jaya_Sri_Maha_Bodhi" className="link" target="_blank" rel="noopener noreferrer">Jaya Sri Maha Bodhi</a>、<a href="https://en.wikipedia.org/wiki/Anuradhapura_massacre" className="link" target="_blank" rel="noopener noreferrer">Anuradhapura massacre</a>（坐标、损伤记录、1985 年袭击）
        </li>
        <li>
          Cunningham, A. (1892). <a href="https://zenodo.org/records/3359554" className="link" target="_blank" rel="noopener noreferrer">Mahâbodhi</a>（菩提伽耶原树的记录）
        </li>
        <li>
          新加坡国家公园局 <a href="https://www.nparks.gov.sg/florafaunaweb/flora/2/9/2915" className="link" target="_blank" rel="noopener noreferrer">Ficus religiosa</a>（形态特征）
        </li>
      </ul>
    </>
  );
}
