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
    title: "APG 分类体系下科、目归属改变的 9 种常见植物",
    description:
      "槭树科、紫金牛科、山茶目、荨麻目在 APG IV 中不再使用。列出鸡爪槭、朱砂根、山茶、榉树、海桐等 9 种实拍植物在旧体系与 APG IV 中的科、目位置及调整依据。",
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
    title: "中文名与亲缘不符的植物：冬青卫矛、海桐、千金榆与榉树",
    description:
      "冬青卫矛、海桐、千金榆、榉树等植物的中文名与其所在的科、目对照，附名称与亲缘一致的例子，以及用学名属名判断亲缘的方法。",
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
      "刺叶、攀援藤本、常绿革质叶、平行侧脉在不同科、目中分别出现。以柊树、日本常春藤、山茶、千金榆等实拍植物为例说明趋同演化，并列出靠叶序和花果区分的要点。",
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
      "壳斗目包括壳斗科、桦木科、胡桃科等。以麻栎、青冈栎、千金榆为例，说明壳斗与果苞、鳞片壳斗与环纹壳斗的区别及壳斗目的野外识别特征。",
    published: "2026-12-02",
    updated: "2026-12-02",
    plants: ["quercus-acutissima", "quercus-glauca", "carpinus-cordata"],
  },
  {
    slug: "ginkgo-living-fossil",
    title: "银杏为什么叫“活化石”：一个纲只剩一种的裸子植物",
    description:
      "银杏是银杏纲唯一现存的物种。内容包括化石记录、无中脉的二叉脉扇形叶、“白果”为种子而非果实，以及 1896 年在东京发现的游动精子。",
    published: "2026-12-03",
    updated: "2026-12-03",
    plants: ["ginkgo-biloba"],
  },
  {
    slug: "autumn-leaf-colors",
    title: "秋叶为什么会变黄、变红？从银杏、鸡爪槭到连香树",
    description:
      "黄色来自类胡萝卜素，红色来自秋季新合成的花青素，褐色来自单宁氧化。列出东京实拍的银杏、花水木、榉树、连香树等的秋色、变色时间及叶色与谱系的关系。",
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
      "花水木的“花瓣”是总苞片，菊花是头状花序，绣球边缘的大花是不育的装饰花。附常见例子对照表和区分单朵花与花序的方法。",
    published: "2026-12-03",
    updated: "2026-12-03",
    plants: ["cornus-florida", "chrysanthemum-morifolium", "deutzia-gracilis", "rhododendron-simsii"],
  },
  {
    slug: "similarity-and-kinship",
    title: "外观相似不能单独证明亲缘：形态与谱系的关系",
    description:
      "外观相似只能作为亲缘假设。从趋同演化、近亲分化、祖征保留和外观判断的不稳定四方面论证，并说明共有衍征和 DNA 证据与形态比较的区别。",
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
      "咖啡豆是茜草科咖啡属核果中的种子，可可豆是锦葵科可可老茎所结荚果中的种子。对照两者的形态、原产地、谱系位置和同科植物，以及咖啡因在咖啡与茶、可可中的独立起源。",
    published: "2026-12-07",
    updated: "2026-12-07",
    plants: ["camellia-japonica", "acer-palmatum", "osmanthus-heterophyllus", "chrysanthemum-morifolium"],
    image: "/external/coffea-arabica-fruit.jpg",
  },
  {
    slug: "hiroshima-ginkgo",
    title: "广岛原爆后重新发芽的银杏：被爆树木名单上的 7 棵",
    description:
      "广岛市登记的被爆树木中有 7 棵银杏，距爆心地 1,120 至 2,160 米。整理各树的地点和距离、安乐寺银杏烧剩树干后次年发芽的记录、和平纪念公园银杏的来历，以及烧过的树为什么还能萌芽。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: ["ginkgo-biloba"],
  },
  {
    slug: "koishikawa-newton-apple-ginkgo",
    title: "小石川植物园的两棵名树：发现精子的银杏与牛顿的苹果",
    description:
      "1896 年平濑作五郎在小石川植物园一棵雌株银杏中发现游动精子；1964 年从英国送来的牛顿苹果嫁接苗因病毒隔离处理，1981 年种入园内。整理两棵树的来历、大小和参观信息。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: ["ginkgo-biloba"],
  },
  {
    slug: "hibiya-kubikake-ginkgo",
    title: "日比谷公园的“首挂银杏”：本多静六“赌上脑袋”移植的大树",
    description:
      "明治时代拓宽道路时险被砍伐的银杏，1902 年由本多静六移植进日比谷公园，约 450 米、历时 25 天。整理移植经过、树的大小与松本楼的关系，以及哪些说法缺少可靠记录。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: ["ginkgo-biloba"],
  },
  {
    slug: "yasukuni-sakura-standard-tree",
    title: "东京樱花开花怎么判定：靖国神社的染井吉野标本木",
    description:
      "气象厅以靖国神社的一棵染井吉野判定东京的开花（5～6 朵）与满开（约 80%）。整理 1966 年以来的标本木历史、平年值与最早纪录，以及染井吉野为何适合当标本、怎样与山樱区分。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: ["prunus-jamasakura"],
  },
  {
    slug: "jomon-sugi",
    title: "屋久岛的绳文杉：一棵日本柳杉到底有多老",
    description:
      "屋久岛绳文杉的树高、周长和树龄：“7,200 年”只是上限，放射性碳测定至少 2,170 年，林野厅 2023 年推定约 2,400 年。整理发现与命名、保护历史、登山路线和柳杉的识别特征。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: [],
  },
  {
    slug: "general-sherman-sequoia",
    title: "谢尔曼将军树：世界上体积最大的树",
    description:
      "美国红杉国家公园的巨杉“谢尔曼将军树”：树干体积约 1,487 立方米、树高 83.8 米、约 2,200 岁。整理命名传说、2021 年山火中的防火布、巨杉与火的关系，以及巨杉和北美红杉的区别。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: ["metasequoia-glyptostroboides"],
  },
  {
    slug: "sri-maha-bodhi",
    title: "斯里兰卡的室利摩诃菩提树：已知最早的人工栽种树木",
    description:
      "阿努拉德普勒的菩提树相传来自佛陀悟道的那棵树，传统年代为公元前 3 世纪。整理《大史》的记载与其局限、支柱与栏杆、1985 年袭击，以及菩提树的识别特征。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: ["ficus-microcarpa"],
  },
  {
    slug: "woolsthorpe-newton-apple",
    title: "牛顿的苹果树：伍尔斯索普庄园的原树和它的后代",
    description:
      "牛顿苹果故事哪些有记录、哪些是附会；伍尔斯索普庄园的“肯特之花”苹果树 19 世纪初被风吹倒后重新生根，后代经嫁接传到剑桥、美国和东京。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: ["malus-halliana"],
  },
  {
    slug: "survivor-tree-911",
    title: "9·11 幸存者之树：从瓦砾中救出的豆梨",
    description:
      "2001 年在世贸中心瓦砾中发现的豆梨，被移到苗圃养护 9 年，2010 年种回纪念广场；之后送出幼苗给受灾社区。同时介绍豆梨在美国从行道树变成入侵植物的经过。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: [],
  },
  {
    slug: "tenere-tree",
    title: "泰内雷之树：撒哈拉沙漠里“最孤独的树”",
    description:
      "尼日尔泰内雷沙漠的金合欢曾是商队路标，根深达 33～36 米，1973 年被卡车撞倒，残骸存于尼亚美国家博物馆。辨析“方圆 400 公里无树”的说法，并介绍这种金合欢的识别特征。",
    published: "2026-12-20",
    updated: "2026-12-20",
    plants: ["albizia-julibrissin"],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function articlesForPlant(plantSlug: string) {
  return articles.filter((a) => a.plants.includes(plantSlug));
}
