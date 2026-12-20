import Link from "next/link";
import TreeLocation from "@/app/components/TreeLocation";
import { ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

export default function HiroshimaGinkgo() {
  return (
    <>
      <p className="article-lead">1945 年 8 月 6 日，广岛遭原子弹轰炸。爆心周围约 2 公里内的树木大多被烧毁，其中一部分在之后几年从残存的树干或根部重新发芽，至今仍活着。广岛市把这些树登记为“被爆树木”，名单上有 7 棵<PlantLink slug="ginkgo-biloba" />。</p>

      <h2>什么是“被爆树木”</h2>
      <p>广岛市自 1996 年度（平成 8 年度）起，把爆心地周围大约 2 公里以内、遭受原爆后仍存活的树木登记为被爆树木，并在树旁设置说明牌。登记的不只有银杏，还包括黑松、糙叶树等多种树木；树木枯死后会从名单中注销。</p>
      <p>2026 年 10 月，一棵登记的黑松受松材线虫病（日语称“松くい虫”）危害枯死，11 月被注销，名单上的被爆树木因此减为 158 棵。也就是说，这份名单仍在随树木的存亡而变化。</p>

      <h2>名单上的 7 棵银杏</h2>
      <p>以下按距爆心地由近到远排列，地点和距离依据广岛市公布的被爆树木名单。</p>
      <ul>
        <li><strong>报专坊</strong>（中区寺町）：1,120 米</li>
        <li><strong>缩景园</strong>（中区上幟町）：1,370 米</li>
        <li><strong>千田小学</strong>（中区东千田町）：1,400 米。原在旧广岛高等师范学校内遭受原爆，后来移植到现址。</li>
        <li><strong>净西寺</strong>（中区住吉町）：1,420 米</li>
        <li><strong>明星院</strong>（东区二叶之里）：1,780 米</li>
        <li><strong>鹤羽根神社</strong>（东区二叶之里）：1,810 米</li>
        <li><strong>安乐寺</strong>（东区牛田本町）：2,160 米</li>
      </ul>
      <p>7 棵中有 5 棵在寺社境内。寺院和神社的树木很少被砍伐或移栽，这也是这些老树能留到今天的原因之一。</p>

      <h2>安乐寺的银杏：烧剩树干，第二年发芽</h2>
      <p>广岛市对安乐寺这棵银杏的记录是：原爆把它烧得只剩树干，第二年树干上冒出了新芽。树干朝向爆心地的一侧至今留有烧焦的伤痕。</p>
      <p>这棵树上部的树干分出几枝，市里的说明特别提到这对银杏来说比较少见。寺院在山门的屋顶上开了一个洞，让树干从中穿过继续生长，而不是锯掉树枝。同一寺院的本堂建于 1788 年，被原爆冲击波严重破坏，至今仍向北倾斜，也被登记为被爆建筑。</p>

      <h2>和平纪念公园里的银杏不是被爆树木</h2>
      <p>常有人以为和平纪念公园里的银杏也是当年的幸存者，其实不是。按广岛市的记录，公园里的银杏是后来捐赠种下的：</p>
      <ul>
        <li>1954 年 3 月，应当时滨井信三市长的请求，静冈县清水市赠送了 10 棵银杏。</li>
        <li>1971 年 9 月，东京的原爆受害者团体赠送了 8 棵银杏作为和平象征，分别来自东京品川的东海寺和镰仓的东庆寺。</li>
      </ul>
      <p>它们是战后重建时为纪念而种的树，与上面登记的被爆树木是两回事。</p>

      <h2>为什么烧过的树还能发芽</h2>
      <p>原爆的热辐射主要灼伤地面以上的部分。土壤能隔热，地下的根系大多保留了下来。很多树的树干和根颈处有平时不萌发的休眠芽，地上部分受损后，这些芽会被激发，长成新枝。</p>
      <p>银杏在这方面能力很强。它的寿命可达上千年，树干受伤后基部常萌发出新枝，老树的枝干上还会长出向下垂的钟乳状瘤突，日语称“乳”，其中也含有能萌发的组织。不过从名单看，能在原爆后重新发芽的并不只有银杏，黑松、糙叶树等多种树木也活了下来。把银杏说成“唯一存活的树”并不准确。</p>

      <h2>怎么认出一棵银杏</h2>
      <p>夏秋季节看叶最容易：扇形叶，没有中脉，叶脉从叶柄处反复二叉分出，放射状伸到叶缘。</p>
      <ArticlePhoto file="ginkgo-biloba/leaf-01.jpg" note="银杏叶：扇形，叶脉二叉分支，无中脉，在短枝上簇生。" />
      <p>冬季落叶后，可以看枝和树皮：</p>
      <ul>
        <li><strong>短枝</strong>：枝条上有许多粗短、密布叶痕的小枝，像一个个小瘤，这是银杏非常有特点的地方。</li>
        <li><strong>树皮</strong>：灰褐色，老树纵向深裂。</li>
        <li><strong>树形</strong>：主干通直，侧枝斜向上伸展。雌株下常能捡到残留的种子（白果）。</li>
      </ul>
      <ArticlePhoto file="ginkgo-biloba/bark-01.jpg" note="银杏的树干：灰褐色，树皮纵裂。" />
      <p>银杏的分类位置、“活化石”的含义以及种子的结构，见<Link href="/articles/ginkgo-living-fossil" className="link">银杏为什么叫“活化石”</Link>。</p>

      <TreeLocation id="hiroshima-ginkgo" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          广岛市「<a href="https://www.city.hiroshima.lg.jp/atomicbomb-peace/fukko/1021101/1026920/1026922/1003421.html" className="link" target="_blank" rel="noopener noreferrer">被爆樹木リスト 一覧</a>」（地点、距爆心地距离）
        </li>
        <li>
          广岛市「<a href="https://www.city.hiroshima.lg.jp/atomicbomb-peace/fukko/1021101/1026920/1026922/1020754.html" className="link" target="_blank" rel="noopener noreferrer">認識番号 N21a53-01 イチョウ</a>」（安乐寺的银杏）
        </li>
        <li>
          广岛市「<a href="https://www.city.hiroshima.lg.jp/shisei/kouhou/1004010/1045546/1054222/1054776.html" className="link" target="_blank" rel="noopener noreferrer">被爆樹木を登録・抹消しました</a>」（2026 年 11 月 11 日，登记标准与现存数量）
        </li>
        <li>
          City of Hiroshima, <a href="https://www.city.hiroshima.lg.jp/english/peace/1029872/1032104/1009629.html" className="link" target="_blank" rel="noopener noreferrer">Ginkgo biloba (F-144)</a> and <a href="https://www.city.hiroshima.lg.jp/english/peace/1029872/1032104/1009607.html" className="link" target="_blank" rel="noopener noreferrer">Ginkgo biloba (B-49)</a>（和平纪念公园内捐赠的银杏）
        </li>
      </ul>
    </>
  );
}
