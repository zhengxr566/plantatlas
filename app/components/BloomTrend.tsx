"use client";

// 历年变化：每年一个点，横线是每个年代的平均，虚线是平年值。鼠标移动或点按时显示当年日期。
import { useEffect, useRef, useState } from "react";
import { formatDay } from "@/lib/phenologyDate";

export type TrendItem = { id: string; label: string; kind: "flower" | "leaf"; normal: number; years: [number, number][] };

const TEXT = {
  zh: { pick: "选择现象", normal: "平年", decade: "各年代平均", dot: "每年的日期", year: (y: number) => `${y} 年`, table: "查看历年日期", hint: "点按图上的点可以看到当年日期", early: "早", late: "晚", diff: (n: number) => (n === 0 ? "与平年相同" : `比平年${n < 0 ? "早" : "晚"} ${Math.abs(n)} 天`) },
  ja: { pick: "現象を選ぶ", normal: "平年", decade: "10年ごとの平均", dot: "各年の日", year: (y: number) => `${y}年`, table: "各年の日付を見る", hint: "点を押すと、その年の日付が出ます", early: "早い", late: "遅い", diff: (n: number) => (n === 0 ? "平年と同じ" : `平年より${Math.abs(n)}日${n < 0 ? "早い" : "遅い"}`) },
};
const H = 300, L = 62, R = 14, T = 14, B = 30, Y0 = 1952, Y1 = 2027;
const MIN_PER_DECADE = 5; // 观测少于 5 年的年代不画平均线

export default function BloomTrend({ items, lang }: { items: TrendItem[]; lang: "zh" | "ja" }) {
  const t = TEXT[lang];
  const [id, setId] = useState(items[0].id);
  const [active, setActive] = useState<number | null>(null);
  const [width, setWidth] = useState(720);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!box.current) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(280, Math.round(e.contentRect.width))));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  const item = items.find((i) => i.id === id)!;
  const days = item.years.map((y) => y[1]);
  const step = Math.max(...days) - Math.min(...days) > 60 ? 20 : 10;
  const lo = Math.floor(Math.min(...days) / step) * step, hi = Math.ceil((Math.max(...days) + 1) / step) * step;
  const x = (y: number) => L + ((y - Y0) / (Y1 - Y0)) * (width - L - R);
  const y = (d: number) => H - B - ((d - lo) / (hi - lo)) * (H - T - B);
  const ticks = Array.from({ length: (hi - lo) / step + 1 }, (_, i) => lo + i * step);
  const decades = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].flatMap((d) => {
    const v = item.years.filter(([yy]) => yy >= d && yy < d + 10);
    return v.length < MIN_PER_DECADE ? [] : [{ from: v[0][0], to: v[v.length - 1][0], mean: v.reduce((a, b) => a + b[1], 0) / v.length }];
  });
  const hit = active === null ? null : item.years.find(([yy]) => yy === active) ?? null;
  const locate = (e: React.PointerEvent<SVGSVGElement>) => {
    const year = Y0 + ((e.clientX - e.currentTarget.getBoundingClientRect().left - L) / (width - L - R)) * (Y1 - Y0);
    setActive(item.years.reduce((a, b) => (Math.abs(b[0] - year) < Math.abs(a[0] - year) ? b : a))[0]);
  };
  const xTicks = (width < 480 ? [1960, 1980, 2000, 2020] : [1960, 1970, 1980, 1990, 2000, 2010, 2020]);

  return (
    <div className={`bloom-trend bloom-tone-${item.kind}`}>
      <div className="bloom-tabs" role="group" aria-label={t.pick}>
        {items.map((i) => (
          <button key={i.id} type="button" aria-pressed={i.id === id} onClick={() => { setId(i.id); setActive(null); }}>{i.label}</button>
        ))}
      </div>
      <p className="bloom-readout" aria-live="polite">
        {hit ? <><strong>{t.year(hit[0])} {formatDay(hit[1])}</strong> {t.diff(hit[1] - item.normal)}</> : <><strong>{item.label}</strong> {t.normal} {formatDay(item.normal)}<small>{t.hint}</small></>}
      </p>
      <div ref={box}>
        <svg width={width} height={H} role="img" aria-label={`${item.label} ${item.years[0][0]}–${item.years[item.years.length - 1][0]}`}
          onPointerMove={locate} onPointerDown={locate} onPointerLeave={(e) => { if (e.pointerType === "mouse") setActive(null); }}>
          {ticks.map((d) => (
            <g key={d}>
              <line x1={L} x2={width - R} y1={y(d)} y2={y(d)} className="bloom-line" />
              <text x={L - 8} y={y(d) + 4} textAnchor="end">{formatDay(d)}</text>
            </g>
          ))}
          {xTicks.map((yy) => <text key={yy} x={x(yy)} y={H - 8} textAnchor="middle">{yy}</text>)}
          <line x1={L} x2={width - R} y1={y(item.normal)} y2={y(item.normal)} className="bloom-normal" />
          {hit && <line x1={x(hit[0])} x2={x(hit[0])} y1={T} y2={H - B} className="bloom-cross" />}
          {item.years.map(([yy, d]) => <circle key={yy} cx={x(yy)} cy={y(d)} r={yy === active ? 6 : 4} className="bloom-dot" />)}
          {decades.map((d) => <line key={d.from} x1={x(d.from) - 3} x2={x(d.to) + 3} y1={y(d.mean)} y2={y(d.mean)} className="bloom-decade" />)}
        </svg>
      </div>
      <p className="bloom-legend">
        <span><i className="bloom-legend-dot" aria-hidden="true" />{t.dot}</span>
        <span><i className="bloom-legend-decade" aria-hidden="true" />{t.decade}</span>
        <span><i className="bloom-legend-normal" aria-hidden="true" />{t.normal}</span>
      </p>
      <details className="street-tree-more">
        <summary>{t.table}</summary>
        <ul className="bloom-years">{[...item.years].reverse().map(([yy, d]) => <li key={yy}><b>{yy}</b> {formatDay(d)}</li>)}</ul>
      </details>
    </div>
  );
}
