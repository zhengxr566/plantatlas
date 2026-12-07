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

function toList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map(String).map((v) => v.trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(/[|、,，]/)
      .map((v) => v.trim())
      .filter(Boolean);
  }

  return [];
}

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
  const list = plants.filter((p) => p.genusSlug === slug);

  if (list.length === 0) {
    return {
      title: "植物属信息｜Plant Atlas World",
    };
  }

  const first = list[0];

  return {
    title: `${first.genus}｜${first.family}・本站收录的${first.genus}植物`,
    description: `${first.genus}（${first.family}，${first.order}）。本站收录 ${list.length} 种：${list
      .slice(0, 6)
      .map((p) => `${p.nameCn}（${p.nameLatin}）`)
      .join("、")}。`,
    alternates: {
      canonical: `https://plantatlasworld.com/genus/${slug}`,
    },
    ...taxonomyRobots(plants.filter((p) => p.genusSlug === slug).length),
  };
}

export default async function GenusPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plants = loadShowcasePlants();

  const list = plants.filter((p) => p.genusSlug === slug);
  if (list.length === 0) notFound();

  const first = list[0];
  const lineageNode = findLineageNode(buildLineageTree(plants, loadPhotos()), `/genus/${slug}`);

  const similarNames = unique(list.flatMap((p) => toList(p.similar)));
  const similarPlants = plants.filter((p) => similarNames.includes(p.nameCn));

  return (
    <AtlasLayout>
      <Breadcrumb
        items={[...taxonomyCrumbs(first, "family"), { name: first.genus }]}
      />

      <h1>{first.genus}</h1>

      <p>
        {first.family}，{first.order}。本站收录 {list.length} 种。
      </p>

      {list.length >= 2 && lineageNode && <LineageTree data={lineageNode} compact />}

      <h2>分类位置</h2>
      <TaxonPath steps={[...taxonSteps(first, "family"), { name: first.genus }]} />

      <h2>收录植物</h2>
      <table className="compare-table">
        <thead>
          <tr>
            <th>中文名</th>
            <th>学名</th>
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
              <td>{plant.habit || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {similarPlants.length > 0 && (
        <>
          <h2>相似植物</h2>

          <ul>
            {similarPlants.slice(0, 12).map((plant) => (
              <li key={plant.slug}>
                <Link href={`/plant/${plant.slug}`} className="link">
                  {plant.nameCn}
                </Link>
                <span className="meta">
                  {" "}
                  · {plant.family} · {plant.genus}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </AtlasLayout>
  );
}
