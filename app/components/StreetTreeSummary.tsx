import Link from "next/link";
import { fmt, getStreetTree } from "@/lib/streetTrees";

// 植物页的“东京的行道树”一节：只有行道树地图收录的树种才显示
export default function StreetTreeSummary({ slug, name, lang }: { slug: string; name: string; lang: "zh" | "ja" }) {
  const s = getStreetTree(slug);
  if (!s) return null;
  if (lang === "ja") {
    const roads = s.roads.slice(0, 3).map((r) => `${r.name}（${fmt(r.n)}本）`).join("、");
    return (
      <>
        <h2>東京の{name}の街路樹</h2>
        <p>
          東京都の街路樹データでは、都道に{fmt(s.total)}本の{name}{s.merged && `（${s.merged.slice(1).join("、")}を含む）`}が植えられています。本数が多いのは{roads}です。樹高の中央値は{s.height}m{s.girth && `、幹周の中央値は${s.girth}cm`}です。
          <Link href={`/ja/street-trees#${slug}`} className="link">{name}の街路樹マップを見る</Link>
        </p>
        <p className="muted">出典：東京都建設局「都道の街路樹」（CC BY 4.0）を集計。国道や区市町村道は含みません。</p>
      </>
    );
  }
  return (
    <>
      <h2>东京的行道树</h2>
      <p>
        东京都的行道树数据中，都道上有 {fmt(s.total)} 棵{name}（日语：<span lang="ja">{(s.merged ?? [s.ja]).join("、")}</span>），棵数最多的路是
        {s.roads.slice(0, 3).map((r, i) => (
          <span key={r.name}>{i > 0 && "、"}<span lang="ja">{r.name}</span>（{fmt(r.n)} 棵）</span>
        ))}
        。树高中位数 {s.height} 米{s.girth && `，干周中位数 ${s.girth} 厘米`}。
        <Link href={`/street-trees#${slug}`} className="link">在行道树地图上查看</Link>
      </p>
      <p className="muted">数据：东京都建设局“都道の街路樹”（CC BY 4.0），由本站统计；不含国道和区市町村道路。</p>
    </>
  );
}
