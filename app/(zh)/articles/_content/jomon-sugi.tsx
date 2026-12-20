import TreeLocation from "@/app/components/TreeLocation";
import { ArticleExternalPhoto, PlantLink } from "@/app/components/ArticleBits";

export default function JomonSugi() {
  return (
    <>
      <p className="article-lead">绳文杉是日本鹿儿岛县屋久岛上的一棵日本柳杉（<i>Cryptomeria japonica</i>），长在海拔 1,328 米的山坡上，是屋久岛最有名的古树。它的年龄常被说成“七千年”，但这个数字并不是测出来的。</p>

      <ArticleExternalPhoto id="story-jomon-sugi" alt="屋久岛的绳文杉" note="树干表面布满瘤状隆起。观景台离树约 15 米，游客不能走近。" />

      <h2>有多大</h2>
      <p>林野厅 2022 年 7 月至 2023 年 10 月的调查结果：</p>
      <ul>
        <li><strong>树高</strong>：22.2 米</li>
        <li><strong>胸高周长</strong>：16.1 米</li>
      </ul>
      <p>旅游资料里常见的“树高 25.3 米、周长 16.4 米”是较早的测量值，测量方法和时间不同，数字也不同。2005 年，大雪压断了一根长约 5 米、重约 1.2 吨的枝条，用直升机运下山，现在陈列在屋久杉自然馆，参观者可以触摸。</p>

      <h2>到底多少岁</h2>
      <ul>
        <li><strong>“7,200 年”</strong>：这是上限而不是年龄。约 7,200 年前附近的海底火山大喷发，屋久岛的生物几乎全部被毁，所以这棵树不太可能更老。</li>
        <li><strong>放射性碳测定（1984 年）</strong>：至少 2,170 ± 110 年。树干中心是空的，最老的木材已经不在，所以这只是下限。</li>
        <li><strong>林野厅 2023 年的推定</strong>：中位数约 2,400 年，范围 1,300～3,600 年。</li>
      </ul>
      <p>DNA 检测也确认了它是一棵树，而不是两棵树长在一起。</p>
      <p>在屋久岛，树龄超过 1,000 年的柳杉才叫“屋久杉”，更年轻的叫“小杉”。屋久岛降雨极多、土壤贫瘠，柳杉长得慢，木材里树脂多、不易腐烂，这被认为是它们能活这么久的原因。</p>

      <h2>发现和命名</h2>
      <p>1966 年 5 月，岛上居民岩川贞治“重新发现”了这棵树（附近有江户时代的伐木桩，说明岛民早就知道它）。岩川按自己的叫法称它“大岩杉”。1967 年一篇报纸文章用日本史前的“绳文时代”来形容它的古老，“绳文杉”这个名字就流传开了。</p>

      <h2>保护</h2>
      <ul>
        <li><strong>1983 年</strong>：环境厅的宣传海报让绳文杉出名，登山者从 1990 年的约 1 万人/年增加到 2008 年的 9 万多人/年。</li>
        <li><strong>1993 年</strong>：屋久岛被列为联合国教科文组织世界自然遗产。</li>
        <li><strong>1996 年</strong>：建成第一座观景台，防止游客踩坏树根周围的土壤。</li>
      </ul>

      <h2>怎么去</h2>
      <p>从荒川登山口出发，沿旧森林铁路的轨道走到大株步道入口（约 8.1 公里），再爬大株步道。往返约 22 公里、爬升约 700 米，需要 9 小时以上。荒川登山口一带对私家车和巴士有季节性的通行规定，出发前请查看屋久岛当地的最新信息。</p>

      <h2>怎么认日本柳杉</h2>
      <ul>
        <li><strong>叶</strong>：短而硬的钻形针叶，长约 0.5～1.5 厘米，螺旋排列，先端向枝条内弯。</li>
        <li><strong>球果</strong>：近球形，直径约 1.5～2.5 厘米，种鳞上有尖齿。</li>
        <li><strong>树皮</strong>：红褐色，纤维质，纵向长条状剥落。</li>
      </ul>
      <p>柳杉属于柏科。同科常见的还有<PlantLink slug="metasequoia-glyptostroboides">水杉</PlantLink>、<PlantLink slug="taxodium-distichum">落羽杉</PlantLink>和<PlantLink slug="juniperus-chinensis">圆柏</PlantLink>。</p>

      <TreeLocation id="jomon-sugi" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          林野厅九州森林管理局<a href="https://www.rinya.maff.go.jp/kyusyu/yakusima_hozen_c/yakusugi3d/jyomonsugi.html" className="link" target="_blank" rel="noopener noreferrer">绳文杉介绍页</a>（海拔、2023 年调查的树高、周长和推定树龄）
        </li>
        <li>
          日本观光厅多语言解说文<a href="https://www.mlit.go.jp/tagengo-db/en/R5-00530.html" className="link" target="_blank" rel="noopener noreferrer">Jōmon Sugi</a>（放射性碳测定、命名、观景台、2005 年断枝）
        </li>
        <li>
          环境省<a href="https://www.env.go.jp/park/yakushima/ywhcc/route/3-1.html" className="link" target="_blank" rel="noopener noreferrer">屋久岛登山路线介绍</a>（荒川登山口至绳文杉）
        </li>
        <li>
          UNESCO <a href="https://whc.unesco.org/en/list/662" className="link" target="_blank" rel="noopener noreferrer">Yakushima</a>
        </li>
        <li>
          Nippon.com <a href="https://www.nippon.com/en/guide-to-japan/cs00080/" className="link" target="_blank" rel="noopener noreferrer">Yakushima 介绍</a>（1966 年 5 月重新发现）
        </li>
      </ul>
    </>
  );
}
