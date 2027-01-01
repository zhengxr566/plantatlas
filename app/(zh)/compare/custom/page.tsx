import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import ComparePicker from "@/app/(zh)/compare/_components/ComparePicker";
import CompareView from "@/app/(zh)/compare/_components/CompareView";
import { findComparePair, publicComparePairs } from "@/lib/generateComparePairs";
import { loadComparePlants } from "@/lib/showcase";

// 读者任选两种植物的对比：/compare/custom?a=<slug>&b=<slug>
// 组合数量很多、没有手写内容，一律不收录；已有正式对比页的组合直接跳转过去。
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function resolve(searchParams: SearchParams) {
  const { a, b } = await searchParams;
  const plants = loadComparePlants();
  return {
    plantA: plants.find((p) => p.slug === a),
    plantB: plants.find((p) => p.slug === b),
  };
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const { plantA, plantB } = await resolve(searchParams);
  return {
    title:
      plantA && plantB && plantA.slug !== plantB.slug
        ? `${plantA.nameCn}与${plantB.nameCn}的对比｜Plant Atlas World`
        : "任选两种植物对比｜Plant Atlas World",
    robots: { index: false, follow: true },
  };
}

export default async function CustomComparePage({ searchParams }: { searchParams: SearchParams }) {
  const { plantA, plantB } = await resolve(searchParams);

  if (!plantA || !plantB || plantA.slug === plantB.slug) {
    return (
      <AtlasLayout wide>
        <Breadcrumb
          items={[{ name: "首页", href: "/" }, { name: "植物对比", href: "/compare" }, { name: "任选对比" }]}
        />
        <h1>任选两种植物对比</h1>
        <p>{plantA && plantA === plantB ? "两边选的是同一种植物，请换一种再对比。" : "请选择两种植物。"}</p>
        <ComparePicker a={plantA?.slug} b={plantB?.slug} />
      </AtlasLayout>
    );
  }

  const pair = findComparePair(publicComparePairs(), plantA.slug, plantB.slug);
  if (pair) redirect(`/compare/${pair.slug}`);

  return <CompareView plant1={plantA} plant2={plantB} slug={`${plantA.slug}-vs-${plantB.slug}`} />;
}
