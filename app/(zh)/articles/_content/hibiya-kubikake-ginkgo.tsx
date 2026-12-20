import Link from "next/link";
import TreeLocation from "@/app/components/TreeLocation";
import { ArticleExternalPhoto, ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

export default function HibiyaKubikakeGinkgo() {
  return (
    <>
      <p className="article-lead">东京日比谷公园的松本楼旁有一棵大<PlantLink slug="ginkgo-biloba" />，日语叫“首かけイチョウ”（也写作“首賭けイチョウ”），意思是“赌上脑袋的银杏”。明治时代修路时它差点被砍掉，因为一位造园家的坚持才移到了现在的位置。</p>

      <h2>为什么叫“赌上脑袋”</h2>
      <p>这棵银杏原本长在今天的日比谷十字路口附近。明治 34 年（1901 年）前后拓宽日比谷大道，它挡在了路上，眼看要被砍掉。</p>
      <p>当时负责设计日比谷公园的是林学家本多静六，后来被称为“日本公园之父”。据东京都公园协会的介绍，本多说了“就算赌上我的脑袋（也要把它移活）”，把树移进了公园。“首”在这里是双关：既指脑袋，也指“丢掉职位”。这句话来自流传下来的说法，目前没有找到当时的会议记录或本多本人的文字作为直接证据。</p>

      <h2>移植了多远</h2>
      <ul>
        <li><strong>年份</strong>：明治 35 年（1902 年）。第二年，也就是 1903 年，日比谷公园作为日本第一座西式近代公园开园。</li>
        <li><strong>距离和工期</strong>：约 450 米，花了 25 天。</li>
        <li><strong>现在的大小</strong>：树干周长约 7 米，树龄估计 400 到 500 年（各资料说法不一）。</li>
      </ul>
      <p>当时没有现代的大型吊车，把这样一棵大树挖起、连根带土运走几百米，在那个年代是很大胆的尝试。银杏根系发达、伤口愈合能力强，这可能也是移植能成功的原因之一。</p>

      <ArticleExternalPhoto id="story-hibiya-kubikake-ginkgo" alt="秋天变黄的日比谷公园首挂银杏，背后是松本楼" note="摄于秋季。从 1902 年移植到这里，已经 120 多年。" />
      {/* TODO: 换成本站在日比谷公园拍的首挂银杏 */}

      <h2>和松本楼的关系</h2>
      <p>银杏就在公园内的西餐厅“日比谷松本楼”门前。松本楼 1903 年随公园一起开业，1923 年关东大地震时被烧毁，1971 年 11 月又在反对冲绳返还协定的示威中被投掷燃烧弹烧毁，1973 年 9 月重新开业。有说法称 1971 年那场火也烧焦了这棵银杏，但我们没有找到可靠的记录，这里不作断定。</p>
      <p>银杏通常在 11 月下旬到 12 月上旬变黄，具体时间每年随气温不同。</p>

      <h2>怎么认出它是银杏</h2>
      <p>就算叶子落光，也能从枝条认出银杏：枝上有许多粗短、密布叶痕的“短枝”，叶子成簇地长在短枝顶端。树皮灰褐色，老树纵向深裂。</p>
      <ArticlePhoto file="ginkgo-biloba/leaf-01.jpg" note="银杏叶：扇形，叶脉从基部反复二叉分出，没有中脉。（本站拍摄的银杏，不是首挂银杏本身）" />
      <ArticlePhoto file="ginkgo-biloba/bark-01.jpg" note="银杏的树干：灰褐色，树皮纵裂。（本站拍摄的银杏）" />
      <p>银杏的“活化石”身份和种子结构，见<Link href="/articles/ginkgo-living-fossil" className="link">银杏为什么叫“活化石”</Link>；广岛原爆后重新发芽的银杏，见<Link href="/articles/hiroshima-ginkgo" className="link">广岛原爆后重新发芽的银杏</Link>。</p>

      <TreeLocation id="hibiya-kubikake" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          东京都公园协会<a href="https://www.tokyo-park.or.jp/park/hibiya/index.html" className="link" target="_blank" rel="noopener noreferrer">日比谷公园介绍页</a>（移植经过、距离、工期、树龄和树干周长）
        </li>
        <li>
          日比谷松本楼官网<a href="https://www.matsumotoro.co.jp/history/" className="link" target="_blank" rel="noopener noreferrer">历史介绍</a>（1971 年火灾与 1973 年重新开业）
        </li>
        <li>
          埼玉县<a href="https://www.pref.saitama.lg.jp/documents/231096/hondadouga_no3.pdf" className="link" target="_blank" rel="noopener noreferrer">关于本多静六的资料（PDF）</a>（本多静六受命设计日比谷公园）
        </li>
      </ul>
    </>
  );
}
