import type { Metadata } from "next";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import ComparePicker from "@/app/(zh)/compare/_components/ComparePicker";
import PairCard from "@/app/components/PairCard";
import { featuredComparePairs } from "@/lib/generateComparePairs";

export const metadata: Metadata = {
  title: "植物对比｜相似植物的形态与分类比较",
  description:
    "两两比较外形相近的植物：各部位照片、叶片、花、果实、树皮和分类位置。",
  alternates: {
    canonical: "https://plantatlasworld.com/compare",
  },
  openGraph: {
    title: "植物对比｜相似植物的形态与分类比较",
    description:
      "两两比较外形相近的植物：各部位照片、叶片、花、果实、树皮和分类位置。",
    url: "https://plantatlasworld.com/compare",
    siteName: "Plant Atlas World",
    type: "website",
  },
};

export default function CompareHubPage() {
  const comparePairs = featuredComparePairs();

  // 按亲缘远近分组：同属、同科、不同科（外形相似但亲缘较远）
  const groups = [
    {
      title: "同属植物",
      text: "亲缘最近，外形也最像，需要看细节。",
      pairs: comparePairs.filter((p) => p.plantA.genusSlug === p.plantB.genusSlug),
    },
    {
      title: "同科不同属",
      text: "同一科的近亲，花或果的基本结构相似。",
      pairs: comparePairs.filter(
        (p) => p.plantA.genusSlug !== p.plantB.genusSlug && p.plantA.familySlug === p.plantB.familySlug
      ),
    },
    {
      title: "不同科，只是长得像",
      text: "亲缘较远，叶形、树皮或名称相近，容易认错。",
      pairs: comparePairs.filter((p) => p.plantA.familySlug !== p.plantB.familySlug),
    },
  ].filter((g) => g.pairs.length > 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "植物对比",
    description: "相似植物的形态与分类比较",
    url: "https://plantatlasworld.com/compare",
  };

  return (
    <AtlasLayout wide>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumb items={[{ name: "首页", href: "/" }, { name: "植物对比" }]} />

      <h1>植物对比</h1>

      <p>
        本站收录植物中外形相近的组合，共 {comparePairs.length} 组。每组并排列出各部位照片，并比较叶片、花、果实、树皮和分类位置。
      </p>

      <h2 id="pick">任选两种植物对比</h2>
      <p>输入植物名查找，也可以先按科、属或生长类型筛选，再选出两种植物，生成照片、形态特征和分类位置的对比页。</p>
      <ComparePicker />

      {groups.map((group) => (
        <section key={group.title}>
          <h2>
            {group.title} <span className="h2-count">{group.pairs.length}</span>
          </h2>
          <p>{group.text}</p>
          <div className="pair-grid">
            {group.pairs.map((pair) => (
              <PairCard key={pair.slug} pair={pair} />
            ))}
          </div>
        </section>
      ))}
    </AtlasLayout>
  );
}