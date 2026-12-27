import data from "@/data/phenology.json";

import { formatDay as formatDayText } from "@/lib/phenologyDate";

export { formatDay } from "@/lib/phenologyDate";

// 东京花期与红叶日历的数据（気象庁「生物季節観測」）。
// 数值由 scripts/build-phenology.mjs 生成；日期都是“以当年 1 月 1 日为 0 的天数”，冬天开花的梅和山茶可以是负数（前一年 12 月）。
export type PhenologyItem = {
  id: string;
  zh: string; // 植物名
  ja: string;
  latin: string;
  eventZh: string;
  eventJa: string;
  kind: "flower" | "leaf";
  slug?: string; // 对应的植物页（data/plants.csv）
  defZh: string; // 观测标准
  defJa: string;
  normal: number; // 平年值（1991～2020 年平均）
  years: [number, number][]; // [年, 日期]
};

export const PHENOLOGY_SOURCE = "https://www.data.jma.go.jp/sakura/data/index.html";
export const PHENOLOGY_GUIDE = "https://www.data.jma.go.jp/sakura/data/shishin.pdf";

const FLOWERS = (n: string): Pick<PhenologyItem, "eventZh" | "eventJa" | "kind" | "defZh" | "defJa"> => ({
  eventZh: "开花", eventJa: "開花", kind: "flower", defZh: `标本木上开了 ${n} 朵花`, defJa: `標本木に${n.replace("～", "〜")}輪の花が咲いた日`,
});
const FALL = { eventZh: "落叶", eventJa: "落葉", kind: "leaf", defZh: "约 80% 的叶子已落", defJa: "葉の約80%が落葉した日" } as const;

const DEFS: Omit<PhenologyItem, "normal" | "years">[] = [
  { id: "001", zh: "梅", ja: "ウメ", latin: "Prunus mume", slug: "prunus-mume", ...FLOWERS("5～6") },
  { id: "002", zh: "山茶", ja: "ツバキ", latin: "Camellia japonica", slug: "camellia-japonica", ...FLOWERS("2～3") },
  { id: "004", zh: "樱花（染井吉野）", ja: "サクラ（ソメイヨシノ）", latin: "Prunus × yedoensis", ...FLOWERS("5～6") },
  { id: "005", zh: "樱花（染井吉野）", ja: "サクラ（ソメイヨシノ）", latin: "Prunus × yedoensis", eventZh: "盛开", eventJa: "満開", kind: "flower", defZh: "约 80% 以上的花已开", defJa: "約80%以上の花が咲いた日" },
  { id: "052", zh: "白车轴草", ja: "シロツメクサ", latin: "Trifolium repens", ...FLOWERS("2～3"), defZh: "开了 2～3 个花球", defJa: "2〜3輪の花（花の集まり）が咲いた日" },
  { id: "012", zh: "银杏", ja: "イチョウ", latin: "Ginkgo biloba", slug: "ginkgo-biloba", eventZh: "发芽", eventJa: "発芽", kind: "leaf", defZh: "约 20% 的芽已展开", defJa: "芽の約20%が発芽した日" },
  { id: "007", zh: "多花紫藤", ja: "ノダフジ", latin: "Wisteria floribunda", ...FLOWERS("5～6") },
  { id: "006", zh: "山踯躅", ja: "ヤマツツジ", latin: "Rhododendron kaempferi", ...FLOWERS("5～6") },
  { id: "009", zh: "绣球", ja: "アジサイ", latin: "Hydrangea macrophylla", slug: "hydrangea-macrophylla", ...FLOWERS("2～3"), defZh: "花球中央的真花开了 2～3 朵", defJa: "装飾花の中にある真の花が2〜3輪咲いた日" },
  { id: "010", zh: "紫薇", ja: "サルスベリ", latin: "Lagerstroemia indica", slug: "lagerstroemia-indica", ...FLOWERS("5～6") },
  { id: "008", zh: "胡枝子", ja: "ヤマハギ", latin: "Lespedeza bicolor", ...FLOWERS("5～6") },
  { id: "011", zh: "芒", ja: "ススキ", latin: "Miscanthus sinensis", eventZh: "抽穗", eventJa: "開花（出穂）", kind: "flower", defZh: "约 20% 的穗已抽出", defJa: "穂の約20%が葉鞘から出た日" },
  { id: "013", zh: "银杏", ja: "イチョウ", latin: "Ginkgo biloba", slug: "ginkgo-biloba", eventZh: "变黄", eventJa: "黄葉", kind: "leaf", defZh: "整棵树大部分变黄，几乎看不到绿色", defJa: "木全体の大部分が黄色になり、緑色がほとんどなくなった日" },
  { id: "015", zh: "鸡爪槭", ja: "イロハモミジ", latin: "Acer palmatum", slug: "acer-palmatum", eventZh: "变红", eventJa: "紅葉", kind: "leaf", defZh: "整棵树大部分变红，几乎看不到绿色", defJa: "木全体の大部分が紅色になり、緑色がほとんどなくなった日" },
  { id: "014", zh: "银杏", ja: "イチョウ", latin: "Ginkgo biloba", slug: "ginkgo-biloba", ...FALL },
  { id: "016", zh: "鸡爪槭", ja: "イロハモミジ", latin: "Acer palmatum", slug: "acer-palmatum", ...FALL },
];

const raw = data.items as unknown as Record<string, { normal: number; years: [number, number][] }>;
// 按平年日期从早到晚
export const phenology: PhenologyItem[] = DEFS.map((d) => ({ ...d, ...raw[d.id] })).sort((a, b) => a.normal - b.normal);

const byId = new Map(phenology.map((p) => [p.id, p]));
export const getPhenology = (id: string) => byId.get(id)!;
export const phenologyForPlant = (slug: string) => phenology.filter((p) => p.slug === slug);

export const LAST_YEAR = Math.max(...phenology.flatMap((p) => p.years.map((y) => y[0])));
export const cityNames = data.cityNames;
export const cityNormals = data.cities as Record<string, (number | null)[]>;

// 表格用：前一年 12 月的日期写明“前一年”
export const formatEdge = (day: number, lang: "zh" | "ja") => (day < 0 ? (lang === "zh" ? "前一年 " : "前年の") : "") + formatDayText(day);

// 某段年份的平均日期
export function meanDay(item: PhenologyItem, from: number, to: number) {
  const v = item.years.filter(([y]) => y >= from && y <= to).map((y) => y[1]);
  return { mean: v.reduce((a, b) => a + b, 0) / v.length, n: v.length };
}

// 最早和最晚的日期及出现的年份
export function extremes(item: PhenologyItem) {
  const days = item.years.map((y) => y[1]);
  const pick = (day: number) => ({ day, years: item.years.filter((y) => y[1] === day).map((y) => y[0]) });
  return { first: pick(Math.min(...days)), last: pick(Math.max(...days)) };
}

export const lastObserved = (item: PhenologyItem) => item.years[item.years.length - 1][0];
export const dayIn = (item: PhenologyItem, year: number) => item.years.find(([y]) => y === year)?.[1];
