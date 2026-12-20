import Link from "next/link";
import TreeLocation from "@/app/components/TreeLocation";
import { ArticleExternalPhoto, PlantLink } from "@/app/components/ArticleBits";

export default function WoolsthorpeNewtonApple() {
  return (
    <>
      <p className="article-lead">英国林肯郡伍尔斯索普庄园（Woolsthorpe Manor）是牛顿的出生地。庄园果园里有一棵老苹果树，传统上认为就是“牛顿看到苹果落地”故事里的那棵。世界各地的“牛顿苹果树”，包括东京小石川植物园那棵，都说是从它嫁接繁殖来的。</p>

      <ArticleExternalPhoto id="story-woolsthorpe-newton-apple" alt="伍尔斯索普庄园的牛顿苹果树和庄园房屋" note="这棵树曾被风吹倒，倒下的部分又重新生根，所以树干斜卧。树下用柳条编的矮篱围起。" />

      <h2>苹果的故事有多少是真的</h2>
      <ul>
        <li><strong>有记录</strong>：1665～1666 年剑桥因鼠疫停课，牛顿回到伍尔斯索普。</li>
        <li><strong>有记录</strong>：牛顿的朋友斯图克利在 1752 年写成的《牛顿爵士生平回忆》里记载，1726 年春天两人在花园里喝茶，牛顿说他当年想到引力，是因为在沉思时看到了一个苹果落地。</li>
        <li><strong>有记录</strong>：牛顿外甥女的丈夫康杜伊特也在 1726 年留下笔记，说 1666 年牛顿在花园里沉思时，想到地球的引力可以延伸到很远。</li>
        <li><strong>没有根据</strong>：“苹果砸到牛顿头上”。斯图克利和康杜伊特都没有这么说。</li>
      </ul>
      <p>牛顿自己从没有写下这个故事，只是在晚年口头讲过。也有历史学家认为故事经过了修饰。</p>

      <h2>这棵树本身</h2>
      <p>19 世纪初，这棵树在风暴中倒下（常见说法是 1816 年，也有资料说 1814 年前后、1820 年前后又倒过一次），倒下的部分重新生根，一直活到现在，所以今天看到的树干是斜卧的。英国国民信托（National Trust）的说法是“被认为”就是那棵树。它的树龄没有用年轮测定过，“350 多年”之类的说法只是估计。</p>

      <h2>传到世界各地</h2>
      <ul>
        <li><strong>约 1820 年</strong>：从这棵树取接穗，在附近的贝尔顿庄园培育。</li>
        <li><strong>约 1939 年</strong>：接穗送到东莫灵（East Malling）研究站和邱园。</li>
        <li><strong>1948 年</strong>：剑桥大学王后学院获赠一棵。</li>
        <li><strong>1954 年</strong>：剑桥大学三一学院和剑桥大学植物园种下嫁接苗。植物园那棵在 2022 年 2 月 19 日被风暴“尤妮丝”吹倒。</li>
        <li><strong>1964 年</strong>：一根接穗从英国送到日本，1981 年种进东京的小石川植物园，详见<Link href="/articles/koishikawa-newton-apple-ginkgo" className="link">小石川植物园的两棵名树</Link>。</li>
        <li><strong>1966～1967 年</strong>：美国国家标准与技术研究院（NIST）在盖瑟斯堡院区种下一棵。</li>
      </ul>
      <p>“达尔文生命之树”项目测定了剑桥大学植物园那棵树的基因组，发现它和三一学院等处的树几乎相同，说明这些后代树是同一个无性系。不过并没有拿来和伍尔斯索普的原树比较，所以还不能证明它们一定来自那棵树。2016 年加拿大也发现，有些号称牛顿苹果后代的树其实不是。</p>

      <h2>品种：肯特之花</h2>
      <p>这棵树的品种是“肯特之花”（Flower of Kent，也叫 Pride of Kent），是 15 世纪就有记录的老品种，果实偏酸，主要用于烹饪；剑桥大学植物园的介绍说它“不太好吃、容易生病”。</p>
      <p>苹果（<i>Malus domestica</i>）是蔷薇科苹果属的落叶树：叶互生、卵形、有锯齿，叶背常有绒毛；春天开 5 瓣、带粉红晕的白花；果实是“梨果”，顶端留有干枯的萼片。同属常见的观赏树有<PlantLink slug="malus-halliana">垂丝海棠</PlantLink>和<PlantLink slug="malus-micromalus">西府海棠</PlantLink>。</p>

      <TreeLocation id="woolsthorpe-newton-apple" />

      <h2>参考资料</h2>
      <ul className="article-refs">
        <li>
          The Newton Project <a href="https://www.newtonproject.ox.ac.uk/view/texts/normalized/OTHE00001" className="link" target="_blank" rel="noopener noreferrer">Stukeley, Memoirs of Sir Isaac Newton&apos;s Life</a>（1752 年手稿全文）
        </li>
        <li>
          University of York <a href="https://www.york.ac.uk/physics-engineering-technology/about/newtons-apple-tree/" className="link" target="_blank" rel="noopener noreferrer">Newton&apos;s apple tree</a>（风暴、繁殖经过、品种）
        </li>
        <li>
          NIST <a href="https://www.nist.gov/blogs/taking-measure/tangled-tale-nists-newton-apple-tree" className="link" target="_blank" rel="noopener noreferrer">The Tangled Tale of NIST&apos;s Newton Apple Tree</a>
        </li>
        <li>
          Cambridge University Botanic Garden <a href="https://www.botanic.cam.ac.uk/storm-eunice-blows-down-cubgs-newtons-apple-tree/" className="link" target="_blank" rel="noopener noreferrer">Storm Eunice blows down CUBG&apos;s Newton&apos;s apple tree</a>（2022 年倒伏、基因组测定）
        </li>
        <li>
          Physics World <a href="https://physicsworld.com/a/newtons-apple-the-birth-of-a/" className="link" target="_blank" rel="noopener noreferrer">Newton&apos;s apple: the birth of a legend</a>
        </li>
      </ul>
    </>
  );
}
