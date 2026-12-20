import TreeLocation from "@/app/components/TreeLocation";
import { ArticleExternalPhoto, PlantLink } from "@/app/components/ArticleBits";

export default function GeneralShermanSequoia() {
  return (
    <>
      <p className="article-lead">美国加利福尼亚州红杉国家公园（Sequoia National Park）的“谢尔曼将军树”是一棵巨杉（<i>Sequoiadendron giganteum</i>），按树干体积算是世界上最大的树。它不是最高的，也不是最老的。</p>

      <ArticleExternalPhoto id="story-general-sherman" alt="红杉国家公园的谢尔曼将军树" note="树前的木栅栏和步道让游客与树根保持距离。红褐色的树皮很厚，富含纤维。" />

      <h2>“最大”指什么</h2>
      <p>美国国家公园管理局（NPS）公布的数据：</p>
      <ul>
        <li><strong>树高</strong>：83.8 米</li>
        <li><strong>地面处周长</strong>：31.1 米，基部最大直径 11.1 米</li>
        <li><strong>树干体积</strong>：约 1,486.6 立方米，树干重量将近 1,400 吨</li>
        <li><strong>第一根大枝</strong>：离地 39.6 米</li>
      </ul>
      <p>“最大”指树干里的木材最多（只算树干，不算枝条）。比它高的树有很多，世界最高的树是一棵叫 Hyperion 的北美红杉，高 110 多米。NPS 估计谢尔曼将军树约 2,200 岁；巨杉最长能活约 3,400 年。</p>

      <h2>名字的来历</h2>
      <p>一般说法是 1879 年，曾在南北战争中随谢尔曼将军作战的詹姆斯·沃尔弗顿以将军的名字为它命名，但这个故事是否属实有疑问。更早时，附近一个空想社会主义团体“卡威亚殖民地”（Kaweah Colony）把它叫做“卡尔·马克思树”。1890 年这里成为国家公园，殖民地解散后，这个名字也就不再使用。</p>

      <h2>巨杉和火</h2>
      <p>对巨杉来说，山火不全是坏事：</p>
      <ul>
        <li>树皮可厚达 46 厘米，纤维质，耐火。</li>
        <li>球果能闭合着保存种子约 20 年。火的热量让球果干燥张开，1～2 周内把种子撒在烧过的裸土上，而巨杉种子正需要这样的土壤才能发芽。</li>
        <li>过去这里的森林每 6～35 年就会烧一次。</li>
      </ul>
      <p>2021 年 9 月，雷击引起的 KNP 复合火灾逼近巨杉林。消防人员用耐火的铝箔状防护布包住谢尔曼将军树的基部，防止火星钻进旧的火疤。加上之前定期进行的计划烧除，这棵树没有被火烧到。</p>
      <p>2006 年 1 月，它最大的一根枝条（直径超过 2 米、长超过 30 米）断落，砸坏了部分栏杆和步道，但树干体积不受影响，排名也没有变。</p>

      <h2>巨杉和北美红杉的区别</h2>
      <ul>
        <li><strong>巨杉</strong>（<i>Sequoiadendron giganteum</i>）：只分布在内华达山脉西坡海拔约 1,200～2,400 米处，成片的小林分散分布；树干最粗壮，体积最大。叶鳞片状、贴着小枝。</li>
        <li><strong>北美红杉</strong>（<i>Sequoia sempervirens</i>）：分布在加州中北部沿海到俄勒冈州西南部，是世界上最高的树。叶多为扁平的条形叶，排成两列。</li>
      </ul>
      <p>两者都属于柏科，和<PlantLink slug="metasequoia-glyptostroboides">水杉</PlantLink>同属一个亚科（红杉亚科）。水杉原产中国，是落叶树，秋天整枝脱落。</p>

      <TreeLocation id="general-sherman" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          NPS <a href="https://www.nps.gov/seki/learn/nature/sherman.htm" className="link" target="_blank" rel="noopener noreferrer">The General Sherman Tree</a>（尺寸、体积）
        </li>
        <li>
          NPS <a href="https://www.nps.gov/places/000/general-sherman-tree.htm" className="link" target="_blank" rel="noopener noreferrer">General Sherman Tree</a>（树龄、卡尔·马克思树）
        </li>
        <li>
          NPS <a href="https://www.nps.gov/seki/learn/nature/bigtrees.htm" className="link" target="_blank" rel="noopener noreferrer">Giant Sequoias</a>（树皮、球果与火、寿命、分布）
        </li>
        <li>
          NPS <a href="https://www.nps.gov/seki/learn/nature/sequoiasandredwoods.htm" className="link" target="_blank" rel="noopener noreferrer">Sequoias and Redwoods</a>（巨杉与北美红杉）
        </li>
        <li>
          NPR (2021-09-20) <a href="https://www.npr.org/2021/09/20/1038972507/california-sequoia-trees-general-sherman-aluminum-blanket" className="link" target="_blank" rel="noopener noreferrer">General Sherman and the aluminum blanket</a>（2021 年火灾）
        </li>
        <li>
          Wikipedia <a href="https://en.wikipedia.org/wiki/General_Sherman_(tree)" className="link" target="_blank" rel="noopener noreferrer">General Sherman (tree)</a>（坐标、命名传说、2006 年断枝）
        </li>
      </ul>
    </>
  );
}
