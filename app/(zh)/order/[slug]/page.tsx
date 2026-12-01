import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import { taxonSteps, taxonomyCrumbs } from "@/lib/structuredData";
import TaxonPath from "@/app/components/TaxonPath";
import { taxonomyRobots } from "@/lib/taxonomy";
import { loadShowcasePlants } from "@/lib/showcase";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plants = loadShowcasePlants();

  const matched = plants.find((p) => p.orderSlug === slug);

  if (!matched) {
    return {
      title: "植物目｜Plant Atlas World",
    };
  }

  return {
    title: `${matched.order}植物有哪些｜分类、特征与常见植物`,
    description: `${matched.order}植物的分类位置、包含科属和常见植物。`,
    alternates: {
      canonical: `https://plantatlasworld.com/order/${slug}`,
    },
    ...taxonomyRobots(plants.filter((p) => p.orderSlug === slug).length),
  };
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plants = loadShowcasePlants();

  const list = plants.filter((p) => p.orderSlug === slug);

  if (list.length === 0) notFound();

  const first = list[0];

  const families = Array.from(
    new Map(
      list
        .filter((p) => p.family && p.familySlug)
        .map((p) => [p.familySlug, { name: p.family, slug: p.familySlug }])
    ).values()
  );

  return (
    <AtlasLayout>
      <Breadcrumb
        items={[...taxonomyCrumbs(first, "class"), { name: first.order }]}
      />

      <h1>{first.order}植物</h1>

      <p>
        {first.order}属于{first.groups.at(-1)?.name ?? first.className}中的一个目。
        当前本站收录 {list.length} 种{first.order}植物，
        包括{list.slice(0, 8).map((p) => p.nameCn).join("、")}等。
      </p>

      <h2>分类位置</h2>

      <TaxonPath steps={[...taxonSteps(first, "class"), { name: first.order }]} />

      <h2>包含哪些科</h2>

      <ul>
        {families.map((family) => (
          <li key={family.slug}>
            <Link href={`/family/${family.slug}`} className="link">
              {family.name}
            </Link>
          </li>
        ))}
      </ul>

      <h2>常见植物</h2>

      <ul>
        {list.map((plant) => (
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
    </AtlasLayout>
  );
}