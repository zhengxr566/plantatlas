import { LAST_YEAR, cityNames, cityNormals, dayIn, extremes, formatDay, formatEdge, getPhenology, lastObserved, phenology } from "@/lib/phenology";

type Lang = "zh" | "ja";
const TEXT = {
  zh: { head: ["现象", "平年", `${LAST_YEAR} 年`, "最早", "最晚", "观测标准"], ended: (y: number) => `观测到 ${y} 年`, year: (y: number[]) => (y.length > 3 ? `${y[y.length - 1]} 年等 ${y.length} 次` : `${y.join("、")} 年`), city: "城市" },
  ja: { head: ["現象", "平年", `${LAST_YEAR}年`, "最も早い日", "最も遅い日", "観測の基準"], ended: (y: number) => `${y}年まで`, year: (y: number[]) => (y.length > 3 ? `${y[y.length - 1]}年など${y.length}回` : `${y.join("、")}年`), city: "都市" },
};
const CITY_ZH: Record<string, string> = { 仙台: "仙台", 札幌: "札幌", 東京: "东京", 名古屋: "名古屋", 京都: "京都", 大阪: "大阪", 広島: "广岛", 福岡: "福冈", 鹿児島: "鹿儿岛" };

export const phenologyName = (id: string, lang: Lang) => {
  const p = getPhenology(id);
  return lang === "zh" ? `${p.zh}${p.eventZh}` : `${p.ja}の${p.eventJa}`;
};

// 东京全部现象的日期表
export function BloomTable({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <div className="street-tree-table bloom-table bloom-dates">
      <table>
        <thead><tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {phenology.map((p) => {
            const { first, last } = extremes(p), latest = dayIn(p, LAST_YEAR);
            return (
              <tr key={p.id}>
                <th scope="row">{phenologyName(p.id, lang)}<small>{lang === "zh" && <span lang="ja">{p.ja} </span>}<i>{p.latin}</i></small></th>
                <td><strong>{formatDay(p.normal)}</strong></td>
                <td>{latest === undefined ? <small>{t.ended(lastObserved(p))}</small> : formatDay(latest)}</td>
                <td>{formatEdge(first.day, lang)}<small>{t.year(first.years)}</small></td>
                <td>{formatDay(last.day)}<small>{t.year(last.years)}</small></td>
                <td className="bloom-def">{lang === "zh" ? p.defZh : p.defJa}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// 各城市平年日期
export function BloomCityTable({ lang }: { lang: Lang }) {
  const ids = ["001", "004", "005", "009", "013", "015"];
  const short = (id: string) => phenologyName(id, lang).replace(/（.*?）/, "");
  return (
    <div className="street-tree-table bloom-table">
      <table>
        <thead><tr><th scope="col">{TEXT[lang].city}</th>{ids.map((id) => <th key={id} scope="col">{short(id)}</th>)}</tr></thead>
        <tbody>
          {cityNames.map((c, i) => (
            <tr key={c}>
              <th scope="row">{lang === "zh" ? CITY_ZH[c] : c}</th>
              {ids.map((id) => { const d = cityNormals[id][i]; return <td key={id}>{d === null ? "—" : formatDay(d)}</td>; })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
