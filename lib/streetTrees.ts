import data from "@/data/streetTrees.json";

// 东京都道的行道树（东京都建设局「都道の街路樹」，CC BY 4.0）。
// 数据由 scripts/build-street-trees.mjs 生成，更新数据或增加树种时修改并重新运行该脚本。
export type StreetTreeStats = {
  slug: string; // data/plants.csv 的 slug；group 为 true 时不是植物页
  cn: string;
  latin: string;
  ja: string;
  merged?: string[]; // 合并统计的树种名（同一物种的别名、品种）
  group?: boolean; // 数据没有写明具体物种
  total: number;
  tama: number; // 多摩地域的棵数（其余为 23 区）
  height: number; // 树高中位数（m）
  girth: number | null; // 干周中位数（cm），多数没有记录时为 null
  thick: number; // 干周 2 m 以上的棵数
  roads: { name: string; n: number }[];
  wards: { name: string; n: number }[];
};

export const STREET_TREE_SOURCE = "https://catalog.data.metro.tokyo.lg.jp/dataset/t000014d2000000029";
export const allStreetTrees = data.allTrees;
export const shownStreetTrees = data.shown;
// 按棵数从多到少
export const streetTrees = data.species as StreetTreeStats[];

const bySlug = new Map(streetTrees.map((s) => [s.slug, s]));
export function getStreetTree(slug: string) {
  return bySlug.get(slug);
}

export const fmt = (n: number) => n.toLocaleString("en-US");
export const percent = (n: number, total: number) => Math.round((n / total) * 100);
