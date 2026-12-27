import Link from "next/link";
import { LAST_YEAR, dayIn, extremes, formatDay, formatEdge, phenologyForPlant } from "@/lib/phenology";

// 植物页的“东京的花期／红叶日期”一节：只有气象厅在东京观测过的植物才显示
export default function BloomSummary({ slug, name, lang }: { slug: string; name: string; lang: "zh" | "ja" }) {
  const items = phenologyForPlant(slug);
  if (items.length === 0) return null;
  const zh = lang === "zh";
  return (
    <>
      <h2>{zh ? "东京的观测日期" : `東京の${name}の観測日`}</h2>
      <ul>
        {items.map((p) => {
          const { first, last } = extremes(p), latest = dayIn(p, LAST_YEAR);
          return zh ? (
            <li key={p.id}><strong>{p.eventZh}</strong>：平年 {formatDay(p.normal)}，最早 {formatEdge(first.day, lang)}，最晚 {formatDay(last.day)}{latest !== undefined && `；${LAST_YEAR} 年为 ${formatDay(latest)}`}。</li>
          ) : (
            <li key={p.id}><strong>{p.eventJa}</strong>：平年は{formatDay(p.normal)}、最も早い年は{formatEdge(first.day, lang)}、最も遅い年は{formatDay(last.day)}{latest !== undefined && `。${LAST_YEAR}年は${formatDay(latest)}`}。</li>
          );
        })}
      </ul>
      <p className="muted">
        {zh ? "数据：气象厅生物季节观测，由本站整理。" : "出典：気象庁「生物季節観測」を加工。"}
        <Link href={zh ? "/bloom-calendar" : "/ja/bloom-calendar"} className="link">{zh ? "东京花期与红叶日历" : "東京の花と紅葉のカレンダーを見る"}</Link>
      </p>
    </>
  );
}
