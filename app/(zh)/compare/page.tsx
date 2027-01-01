import type { Metadata } from "next";
import Link from "next/link";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import ComparePicker from "@/app/(zh)/compare/_components/ComparePicker";
import { publicComparePairs } from "@/lib/generateComparePairs";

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
  const comparePairs = publicComparePairs();

  const compareCount = comparePairs.length;


  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "植物对比",
    description: "相似植物的形态与分类比较",
    url: "https://plantatlasworld.com/compare",
  };

  return (
    <AtlasLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumb items={[{ name: "首页", href: "/" }, { name: "植物对比" }]} />

      <h1>植物对比</h1>

      <p>
        本站收录植物中外形相近的组合，共 {compareCount} 组。每组并排列出各部位照片，并比较叶片、花、果实、树皮和分类位置。
      </p>

      <h2>任选两种植物对比</h2>
      <p>输入植物名查找，也可以先按科、属或生长类型筛选，再选出两种植物，生成照片、形态特征和分类位置的对比页。</p>
      <ComparePicker />

      <h2>对比列表</h2>

      <ul>
        {comparePairs.map((pair) => (
          <li key={pair.slug}>
            <Link href={`/compare/${pair.slug}`} className="link">
              {pair.title}
            </Link>
          </li>
        ))}
      </ul>
    </AtlasLayout>
  );
}