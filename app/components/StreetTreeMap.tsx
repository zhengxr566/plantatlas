"use client";

// 东京都道行道树地图：每次显示一个树种，每棵树一个点。
// 点数多（最多约 2.4 万），所以不用 Leaflet 标记，而是画在 canvas 图块上。
// 树种写在网址的 # 后面（/street-trees#ginkgo-biloba），植物页可以直接链接到某个树种。
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import "leaflet/dist/leaflet.css";

type Leaflet = typeof import("leaflet");
export type StreetTreeOption = {
  slug: string;
  name: string;
  sub: string; // 另一种语言的名称
  latin: string;
  total: number;
  href?: string; // 有植物页时的链接
  features?: { label: string; text: string }[];
  note?: string;
};
type Road = { name: string; n: number };
type Trees = { roads: string[]; n: number; lat: Float64Array; lon: Float64Array; x: Float64Array; y: Float64Array; h: Float32Array; g: Float32Array; road: Uint16Array };

const TEXT = {
  zh: {
    species: "选择树种", every: (n: number) => `全部 ${n} 种`, groups: ["1,000 棵以上", "100～999 棵", "20～99 棵"], page: "植物页", unnamed: "路名无记录", area: "切换地图范围", all: "全部", wards: "23 区", tama: "多摩地区", roads: "棵数最多的路（点击在地图上查看）",
    count: (n: string) => `${n} 棵`, height: "树高", girth: "干周", none: "无记录", loading: "正在加载树木数据…", error: "树木数据加载失败，请刷新页面重试。", data: "行道树数据",
  },
  ja: {
    species: "樹種を選ぶ", every: (n: number) => `全${n}種`, groups: ["1,000本以上", "100〜999本", "20〜99本"], page: "図鑑ページ", unnamed: "通り名の記録なし", area: "表示範囲の切り替え", all: "全体", wards: "23区", tama: "多摩地域", roads: "本数の多い通り（押すと地図に表示）",
    count: (n: string) => `${n}本`, height: "樹高", girth: "幹周", none: "記録なし", loading: "樹木データを読み込み中…", error: "樹木データを読み込めませんでした。ページを再読み込みしてください。", data: "街路樹データ",
  },
};

const AREAS = {
  all: [[35.53, 139.2], [35.82, 139.92]],
  wards: [[35.55, 139.58], [35.81, 139.91]],
  tama: [[35.55, 139.22], [35.8, 139.58]],
} as const;
type Area = keyof typeof AREAS;

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

// 文件里的坐标是与前一棵的差值（单位 0.00001 度）；x、y 是 Web 墨卡托在 0 级时的像素位置
function decode({ roads, d }: { roads: string[]; d: number[] }): Trees {
  const n = d.length / 5;
  const t: Trees = {
    roads, n, lat: new Float64Array(n), lon: new Float64Array(n), x: new Float64Array(n), y: new Float64Array(n),
    h: new Float32Array(n), g: new Float32Array(n), road: new Uint16Array(n),
  };
  let lat = 0, lon = 0;
  for (let i = 0; i < n; i++) {
    lat += d[i * 5];
    lon += d[i * 5 + 1];
    t.lat[i] = lat / 1e5;
    t.lon[i] = lon / 1e5;
    t.x[i] = ((t.lon[i] + 180) / 360) * 256;
    t.y[i] = (0.5 - Math.asinh(Math.tan((t.lat[i] * Math.PI) / 180)) / (2 * Math.PI)) * 256;
    t.h[i] = d[i * 5 + 2] / 10;
    t.g[i] = d[i * 5 + 3];
    t.road[i] = d[i * 5 + 4];
  }
  return t;
}

// 棵数最多的 8 条路（文件里的路名已按棵数从多到少排列）
function topRoads(t: Trees): Road[] {
  const n = new Array<number>(t.roads.length).fill(0);
  t.road.forEach((r) => n[r]++);
  return t.roads.map((name, i) => ({ name, n: n[i] })).filter((r) => r.name).slice(0, 8);
}

const radius = (zoom: number) => (zoom <= 11 ? 1.6 : zoom <= 13 ? 2.4 : zoom <= 15 ? 4 : 6);

export default function StreetTreeMap({ options, lang }: { options: StreetTreeOption[]; lang: "zh" | "ja" }) {
  const text = TEXT[lang];
  const el = useRef<HTMLDivElement>(null);
  const ready = useRef<Promise<{ L: Leaflet; map: import("leaflet").Map } | null> | null>(null);
  const layer = useRef<import("leaflet").GridLayer | null>(null);
  const trees = useRef<Trees | null>(null);
  const picked = useRef(-1); // 高亮的路
  const [road, setRoad] = useState<string | null>(null);
  const [area, setArea] = useState<Area | null>("all");
  const [state, setState] = useState<{ slug: string; status: "ok" | "error"; roads: Road[] } | null>(null);
  const root = useRef<HTMLDivElement>(null);

  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash.slice(1), () => "");
  const current = options.find((o) => o.slug === hash) ?? options[0];
  const slug = current.slug;

  useEffect(() => {
    let cancelled = false;
    let map: import("leaflet").Map | undefined;
    ready.current = import("leaflet").then((L) => {
      if (cancelled || !el.current) return null;
      map = L.map(el.current, { scrollWheelZoom: false, minZoom: 9 });
      map.fitBounds(AREAS.all as unknown as import("leaflet").LatLngBoundsLiteral);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        className: "street-tree-base",
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      const Dots = L.GridLayer.extend({
        createTile(coords: import("leaflet").Coords) {
          const ratio = Math.min(window.devicePixelRatio || 1, 2);
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 256 * ratio;
          const ctx = canvas.getContext("2d");
          const t = trees.current;
          if (!ctx || !t) return canvas;
          ctx.scale(ratio, ratio);
          const scale = 2 ** coords.z;
          const r = radius(coords.z);
          // 先画普通的点，再画高亮的路，避免高亮被盖住
          for (const highlight of [false, true]) {
            if (highlight && picked.current < 0) break;
            ctx.fillStyle = highlight ? "#d9480f" : picked.current < 0 ? "rgba(24,100,52,.75)" : "rgba(24,100,52,.3)";
            for (let i = 0; i < t.n; i++) {
              if ((t.road[i] === picked.current) !== highlight) continue;
              const x = t.x[i] * scale - coords.x * 256;
              const y = t.y[i] * scale - coords.y * 256;
              if (x < -r || y < -r || x > 256 + r || y > 256 + r) continue;
              ctx.beginPath();
              ctx.arc(x, y, highlight ? r + 0.6 : r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          return canvas;
        },
      });
      layer.current = new (Dots as unknown as new () => import("leaflet").GridLayer)().addTo(map);

      // 点击：找最近的一棵树
      map.on("click", (e) => {
        const t = trees.current;
        if (!t || !map) return;
        const scale = 2 ** map.getZoom();
        const p = map.project(e.latlng);
        let best = -1, min = 14 ** 2;
        for (let i = 0; i < t.n; i++) {
          const dist = (t.x[i] * scale - p.x) ** 2 + (t.y[i] * scale - p.y) ** 2;
          if (dist < min) { min = dist; best = i; }
        }
        if (best < 0) return;
        const box = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = t.roads[t.road[best]] || text.unnamed;
        box.append(title);
        const rows = [
          `${text.height}：${t.h[best] ? `${Math.round(t.h[best] * 10) / 10} m` : text.none}`,
          `${text.girth}：${t.g[best] ? `${t.g[best]} cm` : text.none}`,
        ];
        rows.forEach((row) => box.append(document.createElement("br"), row));
        L.popup().setLatLng([t.lat[best], t.lon[best]]).setContent(box).openOn(map);
      });
      return { L, map };
    });
    return () => {
      cancelled = true;
      map?.remove();
      layer.current = null;
    };
  }, [text]);

  // 换树种时加载对应的数据
  useEffect(() => {
    let cancelled = false;
    trees.current = null;
    picked.current = -1;
    layer.current?.redraw();
    Promise.all([
      ready.current,
      fetch(`/data/street-trees/${slug}.json`).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      }),
    ]).then(([leaflet, json]) => {
      if (cancelled || !leaflet) return;
      leaflet.map.closePopup();
      const decoded = decode(json);
      trees.current = decoded;
      layer.current?.redraw();
      setRoad(null);
      setState({ slug, status: "ok", roads: topRoads(decoded) });
    }).catch(() => {
      if (!cancelled) setState({ slug, status: "error", roads: [] });
    });
    return () => { cancelled = true; };
  }, [slug]);

  // 点统计表里的树种链接（#slug）时，回到地图
  useEffect(() => {
    const back = (e: HashChangeEvent) => {
      if (e.isTrusted) root.current?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("hashchange", back);
    return () => window.removeEventListener("hashchange", back);
  }, []);

  function chooseSpecies(next: string) {
    window.history.replaceState(window.history.state, "", `#${next}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  async function show(bounds: import("leaflet").LatLngBoundsExpression) {
    const leaflet = await ready.current;
    leaflet?.map.closePopup();
    leaflet?.map.fitBounds(bounds, { padding: [16, 16], maxZoom: 16 });
  }

  function chooseRoad(name: string) {
    const t = trees.current;
    if (!t) return;
    const next = road === name ? null : name;
    setRoad(next);
    picked.current = next === null ? -1 : t.roads.indexOf(next);
    layer.current?.redraw();
    if (next === null) return;
    setArea(null);
    let s = 90, n = -90, w = 180, e = -180;
    for (let i = 0; i < t.n; i++) {
      if (t.road[i] !== picked.current) continue;
      s = Math.min(s, t.lat[i]); n = Math.max(n, t.lat[i]);
      w = Math.min(w, t.lon[i]); e = Math.max(e, t.lon[i]);
    }
    show([[s, w], [n, e]]);
  }

  const status = state?.slug === slug ? state.status : "loading";
  const roads = state?.slug === slug ? state.roads : [];
  const common = options.slice(0, 8);
  // 下拉列表：按棵数分组，组内按名称排序
  const groups = [
    options.filter((o) => o.total >= 1000),
    options.filter((o) => o.total >= 100 && o.total < 1000),
    options.filter((o) => o.total < 100),
  ].map((list) => [...list].sort((a, b) => a.name.localeCompare(b.name, lang)));

  return (
    <div className="street-tree" ref={root}>
      <div className="tree-map-regions street-tree-species" role="group" aria-label={text.species}>
        {common.map((o) => (
          <button key={o.slug} type="button" aria-pressed={o.slug === slug} onClick={() => chooseSpecies(o.slug)}>
            {o.name}
          </button>
        ))}
        <select aria-label={text.species} value={slug} onChange={(e) => chooseSpecies(e.target.value)}>
          {groups.map((list, i) => (
            <optgroup key={text.groups[i]} label={`${text.every(options.length)} · ${text.groups[i]}`}>
              {list.map((o) => (
                <option key={o.slug} value={o.slug}>{`${o.name}（${o.total.toLocaleString("en-US")}）`}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div ref={el} className="tree-map street-tree-map" />
      <div className="tree-map-regions" role="group" aria-label={text.area}>
        {(Object.keys(AREAS) as Area[]).map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={area === a}
            onClick={() => {
              setArea(a);
              show(AREAS[a] as unknown as import("leaflet").LatLngBoundsLiteral);
            }}
          >
            {text[a]}
          </button>
        ))}
      </div>
      <p className="tree-map-caption" role="status">
        {status === "loading" ? text.loading : status === "error" ? text.error
          : `${current.name}：${text.count(current.total.toLocaleString("en-US"))}`}
      </p>
      <div className="street-tree-info">
        <p>
          <strong>{current.name}</strong>
          {current.sub && <span lang={lang === "zh" ? "ja" : "zh"}> {current.sub}</span>} <i>{current.latin}</i>
          {current.href && <Link href={current.href} className="link">{text.page} ›</Link>}
        </p>
        {current.note && <p className="muted">{current.note}</p>}
        {current.features && (
          <dl>
            {current.features.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>
            ))}
          </dl>
        )}
      </div>
      <p className="street-tree-roads-title">{text.roads}</p>
      <ul className="street-tree-roads">
        {roads.map((r) => (
          <li key={r.name}>
            <button type="button" aria-pressed={road === r.name} onClick={() => chooseRoad(r.name)}>
              <span lang="ja">{r.name}</span>
              <span>{text.count(r.n.toLocaleString("en-US"))}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
