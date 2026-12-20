import TreeLocation from "@/app/components/TreeLocation";
import { ArticleExternalPhoto, ArticlePhoto, PlantLink } from "@/app/components/ArticleBits";

export default function YasukuniSakuraStandardTree() {
  return (
    <>
      <p className="article-lead">每年三月新闻里说的“东京樱花开了”，是日本气象厅（JMA）看了一棵特定的树之后宣布的。这棵树是靖国神社境内的一棵染井吉野，称为“标本木”。</p>

      <h2>“开花”和“满开”怎么判定</h2>
      <p>气象厅的定义如下：</p>
      <ul>
        <li><strong>开花日</strong>：标本木上有 5～6 朵以上的花开放的第一天。</li>
        <li><strong>满开日</strong>：标本木上的花开到全部盛开时的约 80% 以上的第一天。</li>
      </ul>
      <p>所以“开花宣言”并不是说整个东京的樱花都开了，而是这一棵树上开了五六朵。工作人员每天到树下用眼睛确认，看到条件满足就发布。</p>

      <ArticleExternalPhoto id="story-yasukuni-sakura" alt="靖国神社盛开的染井吉野" note="先花后叶，满树只见淡粉白色的花。照片中的不是标本木本身。" />
      {/* TODO: 换成本站在靖国神社拍的樱花 */}

      <h2>为什么是靖国神社的这棵</h2>
      <p>气象厅从 1966 年开始以靖国神社的樱花为东京的标本木。在这之前，用的是气象厅自己院内的树。气象厅的说明是：1964 年迁到大手町后，院内没有合适的樱花，这可能是改用靖国神社的原因。</p>
      <p>东京的开花记录可以追溯到 1927 年，1953 年起观测方法统一。2021 年，气象厅大幅缩减了“生物季节观测”，植物只保留 6 种、9 个项目，动物观测全部停止，原因之一是观测站附近越来越难找到合适的标本木。樱花的开花和满开保留了下来。</p>

      <h2>东京的樱花一般什么时候开</h2>
      <ul>
        <li><strong>平年值</strong>（1991～2020 年平均）：开花 3 月 24 日，满开 3 月 31 日。之前的平年值（1981～2010 年）是开花 3 月 26 日、满开 4 月 3 日，新平年值分别提早了 2 天和 3 天。</li>
        <li><strong>最早开花</strong>：3 月 14 日，2020 年、2021 年和 2023 年都是这一天。</li>
        <li><strong>最早满开</strong>：3 月 21 日（2002 年）。</li>
      </ul>

      <h2>为什么用染井吉野当标本</h2>
      <p>染井吉野（<i>Cerasus</i> × <i>yedoensis</i> &apos;Somei-yoshino&apos;）一般认为出自江户的染井村（今东京都丰岛区驹込一带）的苗圃，一般认为是江户彼岸樱与大岛樱的杂交品种，起源的具体年代和地点仍有争议。</p>
      <p>关键在于：染井吉野几乎不靠种子繁殖，日本各地的植株都是用嫁接或扦插从同一来源繁殖出来的，遗传上几乎相同。同一地区的染井吉野对气温的反应一致，所以一棵树的开花时间就能代表当地的气候。这也是为什么同一条街上的染井吉野会几乎同时开花、同时凋谢。</p>

      <h2>和山樱怎么区分</h2>
      <p>东京常见的另一种樱花是<PlantLink slug="prunus-jamasakura" />。最简单的区别看叶和花是否同时出现：</p>
      <ul>
        <li><strong>染井吉野</strong>：先开花后长叶，满开时整棵树几乎只有淡粉白色的花；花梗和萼筒有毛。</li>
        <li><strong>山樱</strong>：开花的同时长出红褐色的嫩叶，花和叶一起出现；花梗、叶片无毛。</li>
      </ul>
      <ArticlePhoto file="prunus-jamasakura/habit-01.jpg" note="本站拍摄的山樱。山樱是日本的野生樱花，花与红褐色嫩叶同时出现。" />
      <ArticlePhoto file="prunus-jamasakura/leaf-01.jpg" note="山樱的叶：边缘有细锯齿，叶片无毛。" />

      <TreeLocation id="yasukuni-sakura" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          气象厅东京管区气象台<a href="https://www.data.jma.go.jp/tokyo/shosai/kanyoho/sakura/sakura.html" className="link" target="_blank" rel="noopener noreferrer">关于东京樱花开花与满开的说明</a>（定义、标本木的历史、平年值和记录）
        </li>
        <li>
          气象厅<a href="https://www.data.jma.go.jp/suishin/jyouhou/pdf/547.pdf" className="link" target="_blank" rel="noopener noreferrer">生物季节观测缩减的公告（PDF）</a>（2020 年 11 月 10 日，2021 年起的观测缩减）
        </li>
        <li>
          Shirasawa K. et al. (2019). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6796508" className="link" target="_blank" rel="noopener noreferrer">Phased genome sequence of an interspecific hybrid flowering cherry, &apos;Somei-Yoshino&apos;</a>. <i>DNA Research</i> 26(5): 379–389.（染井吉野的起源和无性繁殖）
        </li>
        <li>
          丰岛区<a href="https://www.city.toshima.lg.jp/documents/54909/6shou_1.pdf" className="link" target="_blank" rel="noopener noreferrer">关于染井地区的资料（PDF）</a>（染井村的位置）
        </li>
      </ul>
    </>
  );
}
