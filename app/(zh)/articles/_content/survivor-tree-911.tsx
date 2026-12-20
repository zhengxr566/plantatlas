import TreeLocation from "@/app/components/TreeLocation";
import { ArticleExternalPhoto } from "@/app/components/ArticleBits";

export default function SurvivorTree911() {
  return (
    <>
      <p className="article-lead">纽约“9·11”纪念广场南侧水池旁有一棵豆梨（<i>Pyrus calleryana</i>），叫“幸存者之树”（Survivor Tree）。2001 年 10 月，人们在世贸中心的瓦砾中发现了它，当时它只剩下约 2.4 米高的残干。</p>

      <ArticleExternalPhoto id="story-survivor-tree" alt="纽约 9·11 纪念广场的幸存者之树" note="下部粗糙、带伤疤的是 2001 年受伤的老树干，上面较光滑、笔直向上的枝干是之后长出的新枝。" />

      <h2>被发现时的样子</h2>
      <p>这棵豆梨是 1970 年代种在世贸中心 4 号楼和 5 号楼之间的广场上的，靠近教堂街。2001 年 10 月在瓦砾中找到它时，根被扯断，枝条烧焦折断，树干被熏黑，大部分树体已被压毁。</p>

      <h2>九年的恢复</h2>
      <ul>
        <li><strong>2001 年 11 月</strong>：移到纽约市公园局在布朗克斯区范科特兰公园的苗圃养护，当时高约 2.4 米。</li>
        <li><strong>2010 年 3 月</strong>：两场暴风雨的强风和大雨把它连根吹倒。工作人员把它扶正、修剪、固定，它又活了下来。</li>
        <li><strong>2010 年 12 月 22 日</strong>：重新种回世贸中心原址的纪念广场，当时已长到约 9 米高。</li>
      </ul>

      <h2>幼苗计划</h2>
      <p>2013～2023 年，“9·11”纪念馆每年把从这棵树培育的幼苗送给经历重大灾难的社区，通常每年 3 处，包括 2013 年波士顿马拉松爆炸案后的波士顿、桑迪飓风受灾的纽约远洛克威、2015 年的马德里（第一个海外受赠地）、2017 年的曼彻斯特、2018 年格伦费尔大楼火灾后的伦敦，以及 2022 年的乌克兰。这项计划已在 2023 年结束。</p>

      <h2>豆梨：受欢迎的行道树，也是入侵植物</h2>
      <p>豆梨原产中国等东亚地区。20 世纪初作为梨的砧木引入美国，后来它的园艺品种（如“布拉德福德梨”）成为美国极常见的行道树。但它的果实被鸟吃后，种子被带到路边、荒地和林缘，长成带刺的野生植株，现在在美国多个州被视为入侵植物，马里兰州已禁止销售。</p>
      <ul>
        <li><strong>叶</strong>：互生，圆形到卵形，长约 4～8 厘米，厚而有蜡质，边缘有细钝锯齿、略呈波状；秋天变红到古铜色。</li>
        <li><strong>花</strong>：白色，5 瓣，成团开放，先于叶或与叶同时开放，气味难闻。</li>
        <li><strong>果</strong>：硬，直径约 1 厘米，绿色到褐色，带浅色斑点，经霜后才变软。</li>
        <li><strong>枝</strong>：野生植株常有粗刺。</li>
      </ul>

      <TreeLocation id="survivor-tree" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          9/11 Memorial &amp; Museum <a href="https://www.911memorial.org/visit/memorial/survivor-tree" className="link" target="_blank" rel="noopener noreferrer">The Survivor Tree</a>
        </li>
        <li>
          9/11 Memorial &amp; Museum <a href="https://911memorial.org/blog/survivor-tree-withstood-911-attacks-returns-wtc-grow-memorial-plaza-update-x3" className="link" target="_blank" rel="noopener noreferrer">Survivor Tree returns to the WTC</a>（原来的位置、苗圃、2010 年重新种植）
        </li>
        <li>
          9/11 Memorial &amp; Museum <a href="https://membership.911memorial.org/blog/tree-survived-911-has-solid-chance-survival-after-being-uprooted-bronx" className="link" target="_blank" rel="noopener noreferrer">2010 年被风吹倒的报道</a>
        </li>
        <li>
          9/11 Memorial &amp; Museum <a href="https://911memorial.org/survivor-tree-seedling-program" className="link" target="_blank" rel="noopener noreferrer">Survivor Tree Seedling Program</a>
        </li>
        <li>
          Penn State Extension <a href="https://extension.psu.edu/callery-pear" className="link" target="_blank" rel="noopener noreferrer">Callery Pear</a>（形态特征、入侵性）
        </li>
        <li>
          University of Maryland Extension <a href="https://extension.umd.edu/resource/callery-bradford-pear" className="link" target="_blank" rel="noopener noreferrer">Callery (Bradford) Pear</a>（引入历史、马里兰州禁售）
        </li>
      </ul>
    </>
  );
}
