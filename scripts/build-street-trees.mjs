// 从东京都建设局「都道の街路樹」（CC BY 4.0）生成行道树地图的数据。
// 用法：node scripts/build-street-trees.mjs <tokyo_gairoju.csv> <tokyo_tama_gairoju.csv>
// 下载：https://catalog.data.metro.tokyo.lg.jp/dataset/t000014d2000000029
// 输出：public/data/street-trees/<slug>.json（每棵树，浏览器按需加载）
//       data/streetTrees.json（汇总数字，页面正文用）
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

// 键：data/plants.csv 的 slug。值：数据中的树种名（第一个用作日语名，其余是同一物种的别名、品种）。
// 只收录能对应到一个物种、且有 20 棵以上的名称；“シャクナゲ類”“モクレン属”“不明”等无法确定物种的不收录。
const SPECIES = {
  "ginkgo-biloba": ["イチョウ"],
  "cornus-florida": ["ハナミズキ"],
  "loropetalum-chinense": ["トキワマンサク"],
  "loropetalum-chinense-rubrum": ["ベニバナトキワマンサク"],
  "acer-buergerianum": ["トウカエデ"],
  "zelkova-serrata": ["ケヤキ"],
  "cinnamomum-camphora": ["クスノキ"],
  "osmanthus-fragrans": ["キンモクセイ", "ギンモクセイ"],
  "lithocarpus-edulis": ["マテバシイ"],
  "hibiscus-syriacus": ["ムクゲ"],
  "myrica-rubra": ["ヤマモモ"],
  "malus-halliana": ["ハナカイドウ"],
  "cercis-chinensis": ["ハナズオウ"],
  "lagerstroemia-indica": ["サルスベリ"],
  "ternstroemia-gymnanthera": ["モッコク"],
  "magnolia-kobus": ["コブシ"],
  "camellia-sasanqua": ["サザンカ"],
  "camellia-japonica": ["ツバキ", "ヤブツバキ", "コウオトメツバキ"],
  "camellia-hiemalis": ["カンツバキ", "タチカンツバキ"],
  "ilex-pedunculosa": ["ソヨゴ"],
  "quercus-phillyreoides": ["ウバメガシ"],
  "ilex-rotunda": ["クロガネモチ"],
  "euonymus-japonicus": ["マサキ", "フイリマサキ"],
  "elaeocarpus-zollingeri": ["ホルトノキ"],
  "cercidiphyllum-japonicum": ["カツラ"],
  "ilex-crenata": ["イヌツゲ", "キンメツゲ"],
  "liriodendron-tulipifera": ["ユリノキ"],
  "firmiana-simplex": ["アオギリ"],
  "michelia-figo": ["カラタネオガタマ"],
  "cornus-kousa": ["ヤマボウシ"],
  "liquidambar-styraciflua": ["モミジバフウ", "アメリカフウ", "モミジバフウウ"],
  "liquidambar-formosana": ["フウ"],
  "quercus-myrsinifolia": ["シラカシ"],
  "styphnolobium-japonicum": ["エンジュ"],
  "prunus-persica": ["ハナモモ", "ホウキモモ"],
  "osmanthus-fortunei": ["ヒイラギモクセイ"],
  "enkianthus-perulatus": ["ドウダンツツジ"],
  "syringa-vulgaris": ["ライラック"],
  "chimonanthus-praecox": ["ロウバイ", "ソシンロウバイ"],
  "rhaphiolepis-umbellata": ["シャリンバイ", "ヒメシャリンバイ"],
  "viburnum-dilatatum": ["ガマズミ"],
  "hamamelis-japonica": ["マンサク"],
  "hamamelis-mollis": ["シナマンサク"],
  "cleyera-japonica": ["サカキ", "フイリサカキ"],
  "acer-palmatum": ["イロハモミジ"],
  "photinia-glabra": ["カナメモチ"],
  "photinia-fraseri": ["セイヨウベニカナメモチ"],
  "buxus-microphylla-japonica": ["ツゲ"],
  "ulmus-parvifolia": ["アキニレ"],
  "nandina-domestica": ["ナンテン"],
  "aesculus-turbinata": ["トチノキ"],
  "aesculus-hippocastanum": ["セイヨウトチノキ"],
  "aesculus-carnea": ["ベニバナトチノキ"],
  "ligustrum-lucidum": ["トウネズミモチ"],
  "ligustrum-japonicum": ["ネズミモチ"],
  "ligustrum-vulgare": ["セイヨウイボタ"],
  "ligustrum-obtusifolium": ["イボタノキ"],
  "cornus-officinalis": ["サンシュユ"],
  "distylium-racemosum": ["イスノキ"],
  "ilex-serrata": ["ウメモドキ"],
  "viburnum-odoratissimum-awabuki": ["サンゴジュ"],
  "dendropanax-trifidus": ["カクレミノ"],
  "ilex-integra": ["モチノキ"],
  "corylopsis-spicata": ["トサミズキ"],
  "corylopsis-pauciflora": ["ヒュウガミズキ"],
  "triadica-sebifera": ["ナンキンハゼ"],
  "hydrangea-macrophylla": ["アジサイ"],
  "fraxinus-griffithii": ["シマトネリコ"],
  "thuja-occidentalis": ["ニオイヒバ"],
  "tilia-miqueliana": ["ボダイジュ"],
  "tilia-europaea": ["セイヨウシナノキ"],
  "feijoa-sellowiana": ["フェイジョア"],
  "gardenia-jasminoides": ["クチナシ"],
  "laurus-nobilis": ["ゲッケイジュ"],
  "castanopsis-sieboldii": ["スダジイ"],
  "spiraea-thunbergii": ["ユキヤナギ"],
  "viburnum-wrightii": ["ミヤマガマズミ"],
  "juniperus-chinensis-kaizuka": ["カイヅカイブキ"],
  "juniperus-chinensis": ["ビャクシン"],
  "myrtus-communis": ["ギンバイカ"],
  "sorbaria-sorbifolia": ["ホザキナナカマド"],
  "sorbus-commixta": ["ナナカマド"],
  "metasequoia-glyptostroboides": ["メタセコイア"],
  "salix-babylonica": ["シダレヤナギ"],
  "rhododendron-dilatatum": ["ミツバツツジ"],
  "aucuba-japonica": ["アオキ"],
  "stewartia-pseudocamellia": ["ナツツバキ"],
  "stewartia-monadelpha": ["ヒメシャラ"],
  "euonymus-alatus": ["ニシキギ"],
  "euonymus-hamiltonianus": ["マユミ"],
  "prunus-mume": ["ウメ"],
  "prunus-armeniaca": ["アンズ"],
  "prunus-japonica": ["ニワウメ"],
  "prunus-itosakura": ["シダレザクラ"],
  "styrax-japonicus": ["エゴノキ"],
  "styrax-obassia": ["ハクウンボク"],
  "abelia-grandiflora": ["アベリア"],
  "daphniphyllum-macropodum": ["ユズリハ"],
  "malus-prunifolia": ["ヒメリンゴ", "イヌリンゴ"],
  "carpinus-laxiflora": ["アカシデ"],
  "carpinus-tschonoskii": ["イヌシデ"],
  "machilus-thunbergii": ["タブノキ"],
  "magnolia-liliiflora": ["モクレン", "トウモクレン"],
  "magnolia-denudata": ["ハクモクレン"],
  "magnolia-stellata": ["シデコブシ"],
  "magnolia-grandiflora": ["タイサンボク"],
  "michelia-compressa": ["オガタマノキ", "オガタマ"],
  "osmanthus-heterophyllus": ["ヒイラギ"],
  "acer-platanoides": ["ノルウェーカエデ"],
  "acer-negundo": ["ネグンドカエデ"],
  "acer-pycnanthum": ["ハナノキ"],
  "acer-rubrum": ["アメリカハナノキ"],
  "quercus-serrata": ["コナラ"],
  "quercus-glauca": ["アラカシ"],
  "quercus-acutissima": ["クヌギ"],
  "pseudocydonia-sinensis": ["カリン"],
  "forsythia-suspensa": ["レンギョウ"],
  "eurya-emarginata": ["ハマヒサカキ"],
  "eurya-japonica": ["ヒサカキ"],
  "celtis-sinensis": ["エノキ"],
  "chamaecyparis-obtusa": ["ヒノキ"],
  "chamaecyparis-pisifera": ["サワラ"],
  "arbutus-unedo": ["イチゴノキ", "ヒメイチゴノキ"],
  "trachycarpus-fortunei": ["シュロ"],
  "elaeagnus-pungens": ["ナワシログミ"],
  "cercis-canadensis": ["アメリカハナズオウ"],
  "maackia-amurensis": ["イヌエンジュ"],
  "eriobotrya-japonica": ["ビワ"],
  "callicarpa-japonica": ["ムラサキシキブ"],
  "taxus-cuspidata": ["イチイ", "キャラボク"],
  "pyracantha-coccinea": ["トキワサンザシ"],
  "chionanthus-retusus": ["ヒトツバタゴ"],
  "chionanthus-virginicus": ["アメリカヒトツバタゴ"],
  "ilex-aquifolium": ["セイヨウヒイラギ"],
  "ilex-opaca": ["アメリカヒイラギ"],
  "ilex-cornuta": ["ヒイラギモチ", "シナヒイラギ"],
  "amelanchier-canadensis": ["アメリカザイフリボク"],
  "amelanchier-asiatica": ["ザイフリボク"],
  "citrus-natsudaidai": ["ナツミカン"],
  "pinus-densiflora": ["アカマツ"],
  "pinus-thunbergii": ["クロマツ"],
  "cedrus-deodara": ["ヒマラヤスギ"],
  "podocarpus-macrophyllus": ["イヌマキ"],
  "platycladus-orientalis": ["コノテガシワ"],
  "pittosporum-tobira": ["トベラ"],
  "aphananthe-aspera": ["ムクノキ"],
  "pieris-japonica": ["アセビ"],
  "weigela-coraeensis": ["ハコネウツギ"],
  "diospyros-kaki": ["カキノキ"],
  "clethra-barbinervis": ["リョウブ"],
  "chaenomeles-speciosa": ["ボケ"],
  "robinia-pseudoacacia": ["ニセアカシア"],
  "hibiscus-mutabilis": ["フヨウ"],
  "gleditsia-japonica": ["サイカチ"],
  "lindera-umbellata": ["クロモジ"],
  "nerium-oleander": ["キョウチクトウ"],
  "ficus-erecta": ["イヌビワ"],
};
// 数据只写到类群、没有写具体物种的常见树：单独列出，不对应植物页
const GROUPS = {
  sakura: { names: ["サクラ", "サクラ類"], cn: "樱花（未注明品种）", latin: "Prunus subg. Cerasus" },
  platanus: { names: ["スズカケノキ", "プラタナス"], cn: "悬铃木", latin: "Platanus spp." },
  "evergreen-dogwood": { names: ["ジョウリョクヤマボウシ", "常緑ヤマボウシ"], cn: "常绿四照花", latin: "Cornus spp." },
};
// 超出这个范围的数值视为录入错误，当作没有记录（行道树不会高于 32 m 或粗于 450 cm）
const MAX_HEIGHT_M = 32;
const MAX_GIRTH_CM = 450;

function readCsv(file) {
  const buf = readFileSync(file);
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch {
    text = new TextDecoder("shift_jis").decode(buf);
  }
  text = text.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const head = rows.shift().map((h) => h.trim());
  return rows.filter((r) => r.length === head.length)
    .map((r) => Object.fromEntries(head.map((h, i) => [h, r[i].trim()])));
}

const number = (v, max) => {
  const n = Number.parseFloat(v);
  return Number.isFinite(n) && n > 0 && n <= max ? n : 0; // 0 = 没有记录
};

const [wards, tama] = process.argv.slice(2);
if (!wards || !tama) throw new Error("需要两个 CSV 路径（23 区、多摩）");
const trees = [
  ...readCsv(wards).map((r) => ({
    name: r["樹種"], h: r["樹高(m)"], g: r["幹周(cm）"], area: r["行政区"],
    road: r["通称道路名"] || r["路線名"], lat: r["緯度"], lon: r["経度"],
  })),
  // 多摩的文件没有市町村一栏
  ...readCsv(tama).map((r) => ({
    name: r.name, h: r.height, g: r.perimeter, area: "多摩地域",
    road: r.route_nickname || r.route_name, lat: r.latitude, lon: r.longitude,
  })),
].map((t) => ({ ...t, lat: Number(t.lat), lon: Number(t.lon) }))
  .filter((t) => t.lat > 35.4 && t.lat < 36 && t.lon > 138.9 && t.lon < 140);

const count = (list, key) => {
  const m = new Map();
  list.forEach((t) => m.set(t[key], (m.get(t[key]) ?? 0) + 1));
  return [...m].sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ name, n }));
};
const median = (list) => {
  const s = list.filter(Boolean).sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};

// 从 plants.csv 取中文名和学名，保证和植物页一致
const plants = new Map(readCsv("data/plants.csv").map((p) => [p.slug, p]));
const entries = [
  ...Object.entries(SPECIES).map(([slug, names]) => {
    const p = plants.get(slug);
    if (!p) throw new Error(`plants.csv 中没有 ${slug}`);
    return { slug, names, cn: p.nameCn, latin: p.nameLatin };
  }),
  ...Object.entries(GROUPS).map(([slug, g]) => ({ slug, ...g, group: true })),
];
const used = entries.flatMap((e) => e.names);
if (new Set(used).size !== used.length) throw new Error("同一个树种名用了两次");

const OUT = "public/data/street-trees";
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const summary = [];
for (const { slug, names, cn, latin, group } of entries) {
  const list = trees.filter((t) => names.includes(t.name)).map((t) => ({
    ...t, h: number(t.h, MAX_HEIGHT_M), g: number(t.g, MAX_GIRTH_CM),
  }));
  if (list.length < 20) throw new Error(`${slug} 只有 ${list.length} 棵`);
  const roads = count(list, "road");
  const index = new Map(roads.map((r, i) => [r.name, i]));
  list.sort((a, b) => index.get(a.road) - index.get(b.road)); // 稳定排序：同一条路上保持原顺序

  // 坐标取小数点后 5 位（约 1 m）并存与前一棵的差值，减小文件
  let lat = 0, lon = 0;
  const d = [];
  for (const t of list) {
    const y = Math.round(t.lat * 1e5), x = Math.round(t.lon * 1e5);
    d.push(y - lat, x - lon, Math.round(t.h * 10), Math.round(t.g), index.get(t.road));
    lat = y; lon = x;
  }
  writeFileSync(`${OUT}/${slug}.json`, JSON.stringify({ roads: roads.map((r) => r.name), d }));

  const areas = count(list, "area");
  // 灌木和绿篱大多没有量干周：有记录的不到一半时不给中位数
  const girths = list.filter((t) => t.g);
  summary.push({
    slug, cn, latin,
    ja: names[0],
    ...(names.length > 1 ? { merged: names } : {}),
    ...(group ? { group: true } : {}),
    total: list.length,
    tama: areas.find((a) => a.name === "多摩地域")?.n ?? 0,
    height: median(list.map((t) => t.h)),
    girth: girths.length * 2 >= list.length ? median(girths.map((t) => t.g)) : null,
    thick: girths.filter((t) => t.g >= 200).length, // 干周 2 m 以上
    roads: roads.filter((r) => r.name).slice(0, 5),
    wards: areas.filter((a) => a.name !== "多摩地域").slice(0, 3),
  });
}
summary.sort((a, b) => b.total - a.total);
const shown = summary.reduce((n, s) => n + s.total, 0);
writeFileSync(
  "data/streetTrees.json",
  `{"allTrees":${trees.length},"shown":${shown},"species":[\n${summary.map((s) => JSON.stringify(s)).join(",\n")}\n]}\n`,
);
console.log(`${summary.length} 种，${shown} / ${trees.length} 棵`);
