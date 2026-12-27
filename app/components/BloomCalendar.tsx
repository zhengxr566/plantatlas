"use client";

// 全年日历：每行一个现象，浅色条是最早到最晚，标记是平年日期。今天的位置在浏览器里按东京时间计算。
import { useSyncExternalStore } from "react";
import { formatDay } from "@/lib/phenologyDate";

export type CalendarRow = { id: string; name: string; event: string; kind: "flower" | "leaf"; normal: number; first: number; last: number };

const TEXT = {
  zh: {
    flower: "花", leaf: "叶", range: "浅色条：最早～最晚", normal: "标记：平年日期", today: "今天", next: "接下来",
    days: (n: number) => (n === 0 ? "今天前后" : `约 ${n} 天后`), month: (m: number) => `${m}月`,
    label: (r: CalendarRow) => `${r.name}${r.event}：平年 ${formatDay(r.normal)}，最早 ${formatDay(r.first)}，最晚 ${formatDay(r.last)}`,
  },
  ja: {
    flower: "花", leaf: "葉", range: "薄い帯：最も早い日〜最も遅い日", normal: "印：平年日", today: "今日", next: "これから",
    days: (n: number) => (n === 0 ? "今日ごろ" : `約${n}日後`), month: (m: number) => `${m}月`,
    label: (r: CalendarRow) => `${r.name}の${r.event}：平年${formatDay(r.normal)}、最早${formatDay(r.first)}、最晩${formatDay(r.last)}`,
  },
};

// 横轴从前一年 12 月 1 日到当年 12 月 31 日（梅和山茶最早在 12 月开花）
const START = -31, END = 365;
const pos = (day: number) => `${((day - START) / (END - START)) * 100}%`;
const MONTHS = [-31, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];

function tokyoDay() {
  const [m, d] = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", month: "numeric", day: "numeric" }).format(new Date()).split("/").map(Number);
  return Math.round((Date.UTC(2001, m - 1, d) - Date.UTC(2001, 0, 1)) / 864e5);
}
const never = () => () => {};

export default function BloomCalendar({ rows, lang }: { rows: CalendarRow[]; lang: "zh" | "ja" }) {
  const t = TEXT[lang];
  const today = useSyncExternalStore<number | null>(never, tokyoDay, () => null);
  const upcoming = today === null ? [] : rows
    .map((r) => ({ r, wait: (((r.normal - today) % 365) + 365) % 365 }))
    .sort((a, b) => a.wait - b.wait)
    .slice(0, 4);
  return (
    <div className="bloom">
      <div className="bloom-next" aria-live="off">
        <strong>{t.next}</strong>
        <ul>
          {upcoming.map(({ r, wait }) => (
            <li key={r.id}><span className={`bloom-key bloom-${r.kind}`} aria-hidden="true" />{r.name}{lang === "ja" && "の"}{r.event}<small>{formatDay(r.normal)} · {t.days(wait)}</small></li>
          ))}
        </ul>
      </div>
      <p className="bloom-legend">
        <span><i className="bloom-key bloom-flower" aria-hidden="true" />{t.flower}</span>
        <span><i className="bloom-key bloom-leaf" aria-hidden="true" />{t.leaf}</span>
        <span>{t.normal}</span>
        <span>{t.range}</span>
      </p>
      <div className="bloom-chart">
        <div className="bloom-axis" aria-hidden="true">
          {MONTHS.map((d, i) => <span key={d} style={{ left: pos(d) }}>{t.month(i === 0 ? 12 : i)}</span>)}
        </div>
        <ul className="bloom-rows">
          {rows.map((r) => (
            <li key={r.id} title={t.label(r)}>
              <span className="bloom-name">{r.name}<b>{r.event}</b></span>
              <span className="bloom-track" aria-hidden="true">
                {MONTHS.map((d) => <i key={d} className="bloom-grid" style={{ left: pos(d) }} />)}
                {today !== null && <i className="bloom-today" style={{ left: pos(today) }} />}
                <i className={`bloom-range bloom-${r.kind}`} style={{ left: pos(r.first), width: `calc(${pos(r.last)} - ${pos(r.first)})` }} />
                <i className={`bloom-mark bloom-${r.kind}`} style={{ left: pos(r.normal) }} />
              </span>
              <span className="bloom-date">{formatDay(r.normal)}</span>
            </li>
          ))}
        </ul>
        {today !== null && <p className="bloom-today-note"><i aria-hidden="true" />{t.today}（{formatDay(today)}）</p>}
      </div>
    </div>
  );
}
