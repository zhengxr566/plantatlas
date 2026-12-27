import { fmt, streetTrees, type StreetTreeStats } from "@/lib/streetTrees";

const TEXT = {
  zh: { head: ["树种", "棵数", "23 区", "多摩地区", "树高中位数", "干周中位数"], more: (n: number) => `其余 ${n} 种` },
  ja: { head: ["樹種", "本数", "23区", "多摩地域", "樹高（中央値）", "幹周（中央値）"], more: (n: number) => `ほかの${n}種` },
};
const FIRST = 20;

// 全部树种的统计表。点树种名会在上方地图中显示（链接到 #slug，由 StreetTreeMap 处理）
export default function StreetTreeTable({ lang }: { lang: "zh" | "ja" }) {
  const text = TEXT[lang];
  const table = (list: StreetTreeStats[]) => (
    <div className="street-tree-table">
      <table>
        <thead>
          <tr>{text.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {list.map((s) => (
            <tr key={s.slug}>
              <th scope="row">
                <a href={`#${s.slug}`} className="link">{lang === "zh" ? s.cn : s.ja}</a>
                <small>{lang === "zh" && <span lang="ja">{s.ja} </span>}<i>{s.latin}</i></small>
              </th>
              <td>{fmt(s.total)}</td>
              <td>{fmt(s.total - s.tama)}</td>
              <td>{fmt(s.tama)}</td>
              <td>{s.height} m</td>
              <td>{s.girth ? `${s.girth} cm` : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <>
      {table(streetTrees.slice(0, FIRST))}
      <details className="street-tree-more">
        <summary>{text.more(streetTrees.length - FIRST)}</summary>
        {table(streetTrees.slice(FIRST))}
      </details>
    </>
  );
}
