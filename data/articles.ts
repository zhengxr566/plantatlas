// 原创文章（谱系相关）。正文在 app/(zh)/articles/_content/<slug>.tsx 中逐篇手写。
// plants 列出文章重点讲到的植物，会在这些植物页显示“相关文章”。

export type Article = {
  slug: string;
  title: string;
  // 列表和 meta description 用的摘要
  description: string;
  published: string;
  updated: string;
  plants: string[];
};

export const articles: Article[] = [
  {
    slug: "apg-classification-changes",
    title: "槭树科去哪了？APG 分类体系下“搬了家”的 9 种常见植物",
    description:
      "老图鉴里的槭树科、紫金牛科、山茶目、荨麻目，在 APG 分类体系中都不见了。以鸡爪槭、朱砂根、山茶、榉树、海桐等实拍植物为例，讲清楚它们搬到了哪里、为什么搬。",
    published: "2026-12-01",
    updated: "2026-12-01",
    plants: [
      "acer-palmatum",
      "acer-buergerianum",
      "ardisia-crenata",
      "camellia-japonica",
      "zelkova-serrata",
      "pittosporum-tobira",
      "deutzia-gracilis",
      "cercidiphyllum-japonicum",
      "lagerstroemia-indica",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function articlesForPlant(plantSlug: string) {
  return articles.filter((a) => a.plants.includes(plantSlug));
}
