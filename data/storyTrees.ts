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
