// 生成 data/phenology.json：东京花期与红叶日历（/bloom-calendar）的数据。
// 来源：気象庁「生物季節観測累年値ファイル（CSV）」
//   https://www.data.jma.go.jp/sakura/data/download_ruinenchi.html
// 用法：node scripts/build-phenology.mjs <存放 001.csv、004.csv … 的文件夹>
// 累年值每年春天更新一次（到上一年为止）。LATEST 是累年值里还没有的年份，取自
// 気象庁“最近のデータ”页面；CSV 更新后，脚本会检查两者是否一致，届时可以删掉。
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir) throw new Error("用法：node scripts/build-phenology.mjs <CSV 文件夹>");

const IDS = ["001", "002", "004", "005", "006", "007", "008", "009", "010", "011", "012", "013", "014", "015", "016", "052"];
const LATEST = {
  "001": [2026, 114], "004": [2026, 319], "005": [2026, 328], "009": [2026, 601], "011": [2026, 826],
  "013": [2026, 1124], "014": [2026, 1207], "015": [2026, 1130], "016": [2026, 1207],
};
// 冬天开花的种目：10～12 月的日期属于前一年，但记在该季节的年份下
const WINTER = new Set(["001", "002"]);
const CITY_IDS = ["001", "004", "005", "009", "013", "015"];
const CITIES = ["札幌", "仙台", "東京", "名古屋", "京都", "大阪", "広島", "福岡", "鹿児島"];

// 日期（月日）→ 以当年 1 月 1 日为 0 的天数（统一按平年计算；前一年的日期为负数）
function toDay(md, winter) {
  const m = Math.floor(md / 100), d = md % 100;
  if (m < 1 || m > 12 || d < 1 || d > 31) throw new Error(`日期错误：${md}`);
  const year = winter && m >= 10 ? 2000 : 2001;
  return Math.round((Date.UTC(year, m - 1, d) - Date.UTC(2001, 0, 1)) / 864e5);
}

function read(id) {
  const lines = new TextDecoder("shift_jis").decode(readFileSync(join(dir, `${id}.csv`))).split(/\r?\n/).filter(Boolean);
  const head = lines[1].split(",");
  const yearCols = head.flatMap((h, i) => (/^\d{4}$/.test(h) ? [[Number(h), i]] : []));
  const col = (name) => { const i = head.indexOf(name); if (i < 0) throw new Error(`${id}: 没有“${name}”列`); return i; };
  const rows = new Map(lines.slice(2).map((l) => l.split(",")).map((r) => [r[1].trim(), r]));
  return { yearCols, rows, normal: col("平年値"), min: col("最早値"), max: col("最晩値") };
}

const items = {}, cities = {};
for (const id of IDS) {
  const t = read(id), row = t.rows.get("東京"), winter = WINTER.has(id);
  const years = t.yearCols.flatMap(([y, i]) => (Number(row[i]) ? [[y, toDay(Number(row[i]), winter)]] : []));
  const official = [t.min, t.max].map((i) => toDay(Number(row[i]), winter));
  const range = [Math.min(...years.map((y) => y[1])), Math.max(...years.map((y) => y[1]))];
  if (official[0] !== range[0] || official[1] !== range[1]) throw new Error(`${id}: 最早/最晚与官方不符 ${official} / ${range}`);
  const normal = toDay(Number(row[t.normal]), winter);
  const base = years.filter(([y]) => y >= 1991 && y <= 2020).map((y) => y[1]);
  const mean = base.reduce((a, b) => a + b, 0) / base.length;
  if (Math.abs(mean - normal) > 1) throw new Error(`${id}: 平年值与 1991～2020 年平均不符 ${normal} / ${mean}`);
  const extra = LATEST[id];
  if (extra) {
    const same = years.find(([y]) => y === extra[0]), day = toDay(extra[1], winter);
    if (same && same[1] !== day) throw new Error(`${id}: ${extra[0]} 年的值与 LATEST 不符`);
    if (!same) years.push([extra[0], day]);
  }
  items[id] = { normal, years };
}
for (const id of CITY_IDS) {
  const t = read(id);
  cities[id] = CITIES.map((c) => { const v = Number(t.rows.get(c)[t.normal]); return v ? toDay(v, WINTER.has(id)) : null; });
}
writeFileSync(new URL("../data/phenology.json", import.meta.url), JSON.stringify({ items, cityNames: CITIES, cities }) + "\n");
console.log(Object.entries(items).map(([k, v]) => `${k}:${v.years.length}`).join(" "));
console.log(JSON.stringify(cities));
