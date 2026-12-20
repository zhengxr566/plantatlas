// 有故事的名树。每棵对应一篇文章（data/articles.ts），在 /trees 的地图上标出，
// 文章末尾显示以这棵树为中心的地图。坐标为十进制度数，取自文中参考资料。

export type StoryTree = {
  id: string;
  // 这棵树的名称（中文）
  name: string;
  // 树种中文名和学名
  species: string;
  latin: string;
  // 本站有页面的树种（植物 slug），没有就省略
  plant?: string;
  place: string;
  country: string;
  lat: number;
  lon: number;
  // 坐标的说明（例如只标到城市、或位置不公开）
  coordNote?: string;
  // 一句话概括，用于地图下方的列表
  summary: string;
  article: string;
  // 列表缩略图：data/externalPhotos.ts 的 id 或本站实拍图文件名
  image?: string;
};

export const storyTrees: StoryTree[] = [
  {
    id: "koishikawa",
    name: "小石川植物园：精子发现的银杏与牛顿的苹果",
    species: "银杏、苹果",
    latin: "Ginkgo biloba, Malus domestica",
    plant: "ginkgo-biloba",
    place: "东京都文京区 小石川植物园",
    country: "日本",
    lat: 35.7175,
    lon: 139.7465,
    coordNote: "坐标为植物园正门附近；两棵树都在园内",
    summary: "1896 年在这棵雌株银杏中首次发现种子植物的游动精子；牛顿故居苹果树的嫁接后代 1981 年种入园内。",
    article: "koishikawa-newton-apple-ginkgo",
  },
  {
    id: "hibiya-kubikake",
    name: "日比谷公园的首挂银杏",
    species: "银杏",
    latin: "Ginkgo biloba",
    plant: "ginkgo-biloba",
    place: "东京都千代田区 日比谷公园（松本楼旁）",
    country: "日本",
    lat: 35.6738,
    lon: 139.7557,
    coordNote: "坐标为松本楼，银杏就在门前",
    summary: "1902 年修路时险被砍伐，本多静六据传以“赌上脑袋”担保，移植约 450 米进公园。",
    article: "hibiya-kubikake-ginkgo",
  },
  {
    id: "yasukuni-sakura",
    name: "靖国神社的樱花标本木",
    species: "染井吉野",
    latin: "Cerasus × yedoensis 'Somei-yoshino'",
    place: "东京都千代田区 靖国神社",
    country: "日本",
    lat: 35.6939,
    lon: 139.7431,
    coordNote: "坐标为神社境内，标本木的具体位置未见官方公布",
    summary: "气象厅自 1966 年起用这棵染井吉野判定东京的樱花开花与满开。",
    article: "yasukuni-sakura-standard-tree",
  },
  {
    id: "hiroshima-ginkgo",
    name: "广岛的被爆银杏",
    species: "银杏",
    latin: "Ginkgo biloba",
    plant: "ginkgo-biloba",
    place: "日本广岛市",
    country: "日本",
    lat: 34.3955,
    lon: 132.4536,
    coordNote: "标在爆心地附近；7 棵银杏分布在距爆心地 1.1～2.2 公里的寺社和学校内",
    summary: "1945 年原爆后从烧剩的树干重新发芽，广岛市登记的被爆树木中有 7 棵银杏。",
    article: "hiroshima-ginkgo",
  },
  {
    id: "jomon-sugi",
    name: "屋久岛的绳文杉",
    species: "日本柳杉",
    latin: "Cryptomeria japonica",
    place: "鹿儿岛县 屋久岛",
    country: "日本",
    lat: 30.3613,
    lon: 130.5322,
    coordNote: "坐标为大致位置，海拔 1,328 米",
    summary: "屋久岛最有名的屋久杉，林野厅 2023 年推定树龄约 2,400 年（1,300～3,600 年）；“7,200 年”只是上限。",
    article: "jomon-sugi",
  },
  {
    id: "general-sherman",
    name: "谢尔曼将军树",
    species: "巨杉",
    latin: "Sequoiadendron giganteum",
    place: "美国加利福尼亚州 红杉国家公园",
    country: "美国",
    lat: 36.5817,
    lon: -118.7515,
    summary: "按树干体积算世界最大的树，约 1,487 立方米；2021 年山火时基部被包上防火布。",
    article: "general-sherman-sequoia",
  },
  {
    id: "sri-maha-bodhi",
    name: "室利摩诃菩提树",
    species: "菩提树",
    latin: "Ficus religiosa",
    place: "斯里兰卡 阿努拉德普勒",
    country: "斯里兰卡",
    lat: 8.3447,
    lon: 80.3967,
    summary: "相传来自佛陀悟道的菩提树，传统年代为公元前 3 世纪，是已知种植年代最早的人工栽种树木。",
    article: "sri-maha-bodhi",
  },
  {
    id: "woolsthorpe-newton-apple",
    name: "伍尔斯索普的牛顿苹果树",
    species: "苹果（肯特之花）",
    latin: "Malus domestica 'Flower of Kent'",
    place: "英国林肯郡 伍尔斯索普庄园",
    country: "英国",
    lat: 52.8092,
    lon: -0.6306,
    coordNote: "坐标为庄园房屋，苹果树在房前果园",
    summary: "传统上认为是牛顿苹果故事里的那棵；19 世纪初被风吹倒后重新生根，后代嫁接到世界各地。",
    article: "woolsthorpe-newton-apple",
  },
  {
    id: "survivor-tree",
    name: "9·11 幸存者之树",
    species: "豆梨",
    latin: "Pyrus calleryana",
    place: "美国纽约 9·11 纪念广场",
    country: "美国",
    lat: 40.7112,
    lon: -74.0135,
    coordNote: "坐标为大致位置，树在南侧水池旁",
    summary: "2001 年在世贸中心瓦砾中发现的豆梨，在苗圃养护 9 年后于 2010 年种回原址。",
    article: "survivor-tree-911",
  },
  {
    id: "tenere-tree",
    name: "泰内雷之树",
    species: "金合欢",
    latin: "Vachellia tortilis subsp. raddiana",
    place: "尼日尔 泰内雷沙漠",
    country: "尼日尔",
    lat: 17.7442,
    lon: 10.0828,
    coordNote: "坐标为原址，残骸现存尼亚美的国家博物馆",
    summary: "沙漠商队的路标，根深达 33～36 米；1973 年被卡车撞倒。",
    article: "tenere-tree",
  },
];

export function storyTreeForArticle(slug: string) {
  return storyTrees.find((t) => t.article === slug);
}

// 传给地图组件的精简数据
export function mapTrees(list: StoryTree[] = storyTrees) {
  return list.map((t) => ({
    id: t.id,
    name: t.name,
    place: t.place,
    lat: t.lat,
    lon: t.lon,
    href: `/articles/${t.article}`,
  }));
}

export function formatCoord(t: StoryTree) {
  return `${Math.abs(t.lat).toFixed(4)}°${t.lat >= 0 ? "N" : "S"}，${Math.abs(t.lon).toFixed(4)}°${t.lon >= 0 ? "E" : "W"}`;
}
