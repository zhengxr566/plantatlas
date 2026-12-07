import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { taxonomyRobots } from "@/lib/taxonomy";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import LineageTree from "@/app/components/LineageTree";
import { buildLineageTree, findLineageNode } from "@/lib/lineage";
import { loadPhotos } from "@/lib/loadPhotos";
import { taxonSteps, taxonomyCrumbs } from "@/lib/structuredData";
import TaxonPath from "@/app/components/TaxonPath";
import { loadShowcasePlants } from "@/lib/showcase";

function unique(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plants = loadShowcasePlants();
  const list = plants.filter((p) => p.familySlug === slug);

  if (list.length === 0) {
    return {
      title: "植物科属信息｜Plant Atlas World",
    };
  }

  const first = list[0];

  return {
    title: `${first.family}｜${first.order}・本站收录的${first.family}植物`,
    description: `${first.family}（${first.order}）。本站收录 ${list.length} 种：${list
      .slice(0, 6)
      .map((p) => `${p.nameCn}（${p.nameLatin}）`)
      .join("、")}。`,
    alternates: {
      canonical: `https://plantatlasworld.com/family/${slug}`,
    },
    ...taxonomyRobots(plants.filter((p) => p.familySlug === slug).length),
  };
}

export default async function FamilyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plants = loadShowcasePlants();

  const list = plants.filter((p) => p.familySlug === slug);
  if (list.length === 0) notFound();

  const first = list[0];
  const lineageNode = findLineageNode(buildLineageTree(plants, loadPhotos()), `/family/${slug}`);

  const genera = unique(list.map((p) => p.genus));

  return (
    <AtlasLayout>
      <Breadcrumb
        items={[...taxonomyCrumbs(first, "order"), { name: first.family }]}
      />

      <h1>{first.family}</h1>

      <p>
        {first.order}。本站收录 {list.length} 种，分属 {genera.length} 属。
      </p>

      {list.length >= 2 && lineageNode && <LineageTree data={lineageNode} compact />}

      <h2>分类位置</h2>
      <TaxonPath steps={[...taxonSteps(first, "order"), { name: first.family }]} />

      <h2>收录植物</h2>
      <table className="compare-table">
        <thead>
          <tr>
            <th>中文名</th>
            <th>学名</th>
            <th>属</th>
            <th>生活型</th>
          </tr>
        </thead>
        <tbody>
          {list.map((plant) => (
            <tr key={plant.slug}>
              <td>
                <Link href={`/plant/${plant.slug}`} className="link">
                  {plant.nameCn}
                </Link>
              </td>
              <td>
                <i>{plant.nameLatin}</i>
              </td>
              <td>
                <Link href={`/genus/${plant.genusSlug}`} className="link">
                  {plant.genus}
                </Link>
              </td>
              <td>{plant.habit || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AtlasLayout>
  );
}
