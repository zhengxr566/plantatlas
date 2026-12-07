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
  // 结构化数据用的代表图（省略时用 plants 的实拍图）。文章主角没有实拍图时填外部图片
  image?: string;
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
  {
    slug: "misleading-plant-names",
    title: "名字会骗人：冬青卫矛不是冬青，海桐不是桐，千金榆不是榆",
    description:
      "中文植物名多按外形和用途起名，常与亲缘关系不符。以冬青卫矛、海桐、千金榆、榉树等实拍植物为例，对照它们真正所在的科和目，并介绍用学名判断亲缘的方法。",
    published: "2026-12-02",
    updated: "2026-12-02",
    plants: [
      "euonymus-japonicus",
      "pittosporum-tobira",
      "carpinus-cordata",
      "zelkova-serrata",
      "cornus-florida",
      "osmanthus-heterophyllus",
    ],
  },
  {
    slug: "lookalikes-convergent-evolution",
    title: "长得像不等于亲戚：柊树与枸骨、常春藤与爬山虎的趋同演化",
    description:
      "带刺的叶、爬墙的藤、油亮的厚叶，在不同的科、目里反复出现。用柊树、日本常春藤、山茶、千金榆等实拍照片讲解趋同演化，以及靠叶序、花果分辨“撞衫”植物的方法。",
    published: "2026-12-02",
    updated: "2026-12-02",
    plants: [
      "osmanthus-heterophyllus",
      "hedera-rhombea",
      "camellia-japonica",
      "quercus-glauca",
      "euonymus-japonicus",
      "carpinus-cordata",
      "zelkova-serrata",
    ],
  },
  {
    slug: "fagales-acorns",
    title: "橡子从哪来：麻栎、青冈栎与千金榆，看懂壳斗目",
    description:
      "核桃、板栗、橡树和桦树同属壳斗目。从实拍的麻栎、青冈栎、千金榆出发，讲解壳斗与果苞、鳞片壳斗与环纹壳斗的区别，以及在野外认出壳斗目树木的方法。",
    published: "2026-12-02",
    updated: "2026-12-02",
    plants: ["quercus-acutissima", "quercus-glauca", "carpinus-cordata"],
  },
  {
    slug: "ginkgo-living-fossil",
    title: "银杏为什么叫“活化石”：一个纲只剩一种的裸子植物",
    description:
      "银杏是银杏纲唯一现存的物种。从化石记录、没有中脉的扇形叶、“白果”其实是种子，到 1896 年在东京发现的游动精子，讲清银杏在植物谱系中的特殊位置。",
    published: "2026-12-03",
    updated: "2026-12-03",
    plants: ["ginkgo-biloba"],
  },
  {
    slug: "autumn-leaf-colors",
    title: "秋叶为什么会变黄、变红？从银杏、鸡爪槭到连香树",
    description:
      "黄色是被揭开的类胡萝卜素，红色是秋天新合成的花青素，褐色来自单宁。用东京实拍的银杏、花水木、榉树、连香树等，讲解秋叶变色的原理、叶色与谱系的关系和观赏时间。",
    published: "2026-12-03",
    updated: "2026-12-03",
    plants: [
      "ginkgo-biloba",
      "acer-palmatum",
      "acer-buergerianum",
      "cornus-florida",
      "zelkova-serrata",
      "cercidiphyllum-japonicum",
      "quercus-acutissima",
      "lagerstroemia-indica",
    ],
  },
  {
    slug: "bracts-and-flower-heads",
    title: "那不是一朵花：花水木的苞片、菊花的头状花序与绣球的装饰花",
    description:
      "花水木的“花瓣”是苞片，一朵菊花由几百朵小花组成，绣球的大花不结种子。结合实拍照片讲解苞片、头状花序和装饰花，以及判断“是不是一朵花”的方法。",
    published: "2026-12-03",
    updated: "2026-12-03",
    plants: ["cornus-florida", "chrysanthemum-morifolium", "deutzia-gracilis", "rhododendron-simsii"],
  },
  {
    slug: "similarity-and-kinship",
    title: "长得像，就是近亲吗？为什么不能单凭外观判断谱系",
    description:
      "外观相似只能提出假设，不能证明亲缘。从趋同演化、近亲分化、古老特征的保留和人眼判断的不稳定四个方面论证，并说明花果结构、共有衍征和 DNA 为什么更可靠。",
    published: "2026-12-03",
    updated: "2026-12-03",
    plants: [
      "acer-palmatum",
      "acer-buergerianum",
      "prunus-jamasakura",
      "pseudocydonia-sinensis",
      "osmanthus-heterophyllus",
      "zelkova-serrata",
      "carpinus-cordata",
      "camellia-japonica",
      "pittosporum-tobira",
      "hedera-rhombea",
    ],
  },
  {
    slug: "coffee-and-cacao",
    title: "咖啡和巧克力分别来自什么植物？茜草科的咖啡与锦葵科的可可",
    description:
      "咖啡豆是茜草科咖啡树红色核果里的种子，可可豆是锦葵科可可树干上大果实里的种子。介绍两种植物的花果、谱系位置和亲戚，以及咖啡因在咖啡、茶、可可中各自独立演化的故事。",
    published: "2026-12-07",
    updated: "2026-12-07",
    plants: ["camellia-japonica", "acer-palmatum", "osmanthus-heterophyllus", "chrysanthemum-morifolium"],
    image: "/external/coffea-arabica-fruit.jpg",
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function articlesForPlant(plantSlug: string) {
  return articles.filter((a) => a.plants.includes(plantSlug));
}
