// 外部的免费授权图片（目前全部来自 Wikimedia Commons），只在还没有本站实拍图的地方作补充。
// - 图片保存在 public/external/（Commons 缩略图重新压缩，最宽 960px），不放进 public/photos/，以免和实拍图混在一起。
// - 每张都必须写明作者、许可协议和原始页面，显示时自动附上署名。
// - 同一种植物、同一部位有了本站实拍图后，会自动改为显示实拍图（见 lib/externalPhotos.ts）。
// - 外部图片不算“实拍图”：不会让隐藏的植物页重新出现，也不会进入图片 sitemap 和结构化数据。

export type ExternalPhoto = {
  id: string;
  // 植物的 slug（学名小写连字符），与 data/plants.csv 一致；不在 plants.csv 里的植物也可以用
  plant: string;
  part: "leaf" | "flower" | "fruit" | "bark" | "habit";
  src: string;
  width: number;
  height: number;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  sourceName: string;
};

const COMMONS = "Wikimedia Commons";

export const externalPhotos: ExternalPhoto[] = [
  {
    id: "coffea-arabica-flower",
    plant: "coffea-arabica",
    part: "flower",
    src: "/external/coffea-arabica-flower.jpg",
    width: 960,
    height: 643,
    author: "B.navez",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Coffea_arabica_flowers.JPG",
    sourceName: COMMONS,
  },
  {
    id: "coffea-arabica-fruit",
    plant: "coffea-arabica",
    part: "fruit",
    src: "/external/coffea-arabica-fruit.jpg",
    width: 960,
    height: 720,
    author: "Roger Burger",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Coffee_arabica_cherry.jpg",
    sourceName: COMMONS,
  },
  {
    id: "theobroma-cacao-fruit",
    plant: "theobroma-cacao",
    part: "fruit",
    src: "/external/theobroma-cacao-fruit.jpg",
    width: 960,
    height: 643,
    author: "AlejandroLinaresGarcia",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:CacaoChonita12.JPG",
    sourceName: COMMONS,
  },
  {
    id: "theobroma-cacao-flower",
    plant: "theobroma-cacao",
    part: "flower",
    src: "/external/theobroma-cacao-flower.jpg",
    width: 960,
    height: 677,
    author: "H. Zell",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Theobroma_cacao_flower_01.JPG",
    sourceName: COMMONS,
  },
  {
    id: "theobroma-cacao-seeds",
    plant: "theobroma-cacao",
    part: "fruit",
    src: "/external/theobroma-cacao-seeds.jpg",
    width: 768,
    height: 1024,
    author: "Lolay",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cocoa_Pods_and_Seeds.jpg",
    sourceName: COMMONS,
  },
  {
    id: "cinnamomum-camphora-leaf",
    plant: "cinnamomum-camphora",
    part: "leaf",
    src: "/external/cinnamomum-camphora-leaf.jpg",
    width: 960,
    height: 720,
    author: "Forest and Kim Starr",
    license: "CC BY 3.0 US",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/us/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Starr-180406-0770-Cinnamomum_camphora-leaves-DOFAW_Arboretum_Hilo-Hawaii_(39560058730).jpg",
    sourceName: COMMONS,
  },
  {
    id: "prunus-mume-flower",
    plant: "prunus-mume",
    part: "flower",
    src: "/external/prunus-mume-flower.jpg",
    width: 960,
    height: 720,
    author: "Greg Peterson",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Japanese_Apricot_Prunus_Mume_%E6%A2%85_Blossoms_(248288253).jpeg",
    sourceName: COMMONS,
  },
  {
    id: "cornus-officinalis-habit",
    plant: "cornus-officinalis",
    part: "habit",
    src: "/external/cornus-officinalis-habit.jpg",
    width: 960,
    height: 719,
    author: "Kjeongeun",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cornus_officinalis_6.jpg",
    sourceName: COMMONS,
  },
  {
    id: "cornus-officinalis-flower",
    plant: "cornus-officinalis",
    part: "flower",
    src: "/external/cornus-officinalis-flower.jpg",
    width: 960,
    height: 720,
    author: "Shuvaev",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cornus_officinalis,_Morris_Arboretum_04.jpg",
    sourceName: COMMONS,
  },
];
