import AtlasShell from "./AtlasShell";
import LineageSidebar, { type SidebarNode } from "./LineageSidebar";
import type { SearchEntry } from "./SiteSearch";
import { featuredComparePairs } from "@/lib/generateComparePairs";
import { loadPhotos } from "@/lib/loadPhotos";
import { buildLineageTree, type LineageNode } from "@/lib/lineage";
import { loadShowcasePlants } from "@/lib/showcase";

// 侧栏只需要名称、链接和学名
function toSidebar(node: LineageNode): SidebarNode {
  return node.level === "plant"
    ? { name: node.name, href: node.href, latin: node.card?.latin }
    : { name: node.name, children: node.children?.map(toSidebar) };
}

// 侧栏数据在服务端从 plants.csv 生成，和正文使用同一份数据
function buildSidebarData() {
  const plants = loadShowcasePlants();
  const photoCount = new Map<string, number>();
  loadPhotos().forEach((p) =>
    photoCount.set(p.plant, (photoCount.get(p.plant) ?? 0) + 1)
  );

  // 有实拍图的植物优先展示
  const featuredPlants = [...plants]
    .sort((a, b) => (photoCount.get(b.slug) ?? 0) - (photoCount.get(a.slug) ?? 0))
    .slice(0, 6)
    .map((p) => ({ slug: p.slug, nameCn: p.nameCn, family: p.family, genus: p.genus }));

  const featuredCompares = featuredComparePairs()
    .slice(0, 6)
    .map((p) => ({ slug: p.slug, title: p.title }));

  // 与谱系地图同一棵树（被子植物按 APG IV 演化支）
  const tree = (buildLineageTree(plants, []).children ?? []).map(toSidebar);

  return {
    featuredPlants,
    featuredCompares,
    tree,
  };
}

// 顶部搜索的索引：植物（中文名 + 别名 + 学名 + 科）、属、科
function buildSearchEntries(): SearchEntry[] {
  const plants = loadShowcasePlants();
  const entries: SearchEntry[] = plants.map((p) => ({
    name: p.nameCn,
    sub: `${p.nameLatin} · ${p.family}`,
    aliases: p.aliases,
    href: `/plant/${p.slug}`,
    kind: "plant",
  }));
  const seen = new Set<string>();
  plants.forEach((p) => {
    if (p.genusSlug && !seen.has(`g:${p.genusSlug}`)) {
      seen.add(`g:${p.genusSlug}`);
      entries.push({ name: p.genus, sub: p.family, href: `/genus/${p.genusSlug}`, kind: "genus" });
    }
    if (p.familySlug && !seen.has(`f:${p.familySlug}`)) {
      seen.add(`f:${p.familySlug}`);
      entries.push({ name: p.family, sub: p.order, href: `/family/${p.familySlug}`, kind: "family" });
    }
  });
  return entries;
}

// wide：电脑上不显示侧栏，正文占满宽度（首页和对比页）；手机上仍可从菜单打开侧栏
export default function AtlasLayout({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <AtlasShell
      sidebar={<LineageSidebar {...buildSidebarData()} />}
      searchEntries={buildSearchEntries()}
      wide={wide}
    >
      {children}
    </AtlasShell>
  );
}
