"use client";

// 名树地图：Leaflet + OpenStreetMap 底图（可缩放到街道）。
// - 不传 focus：标出全部名树，自动缩放到能看见全部标记；编号对应页面下方的列表。
// - 传 focus：以这棵树为中心放大，用于文章末尾的“位置”。
// 地图只在浏览器里加载；树名、地点和坐标同时以文字列在页面上，不依赖地图。
import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

export type MapTree = {
  id: string;
  name: string;
  place: string;
  lat: number;
  lon: number;
  href: string;
};

// 快速切换的区域（例如东京市区的几棵树在全国视图里会重叠）
export type MapRegion = { label: string; bounds: [[number, number], [number, number]] };

const NO_REGIONS: MapRegion[] = [];

export default function TreeMap({
  trees,
  focus,
  regions = NO_REGIONS,
}: {
  trees: MapTree[];
  focus?: string;
  regions?: MapRegion[];
}) {
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const [region, setRegion] = useState<string>(regions[0]?.label ?? "");

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;
    import("leaflet").then((L) => {
      if (cancelled || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false, worldCopyJump: true });
      mapRef.current = map;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      const focusTree = focus ? trees.find((t) => t.id === focus) : undefined;
      const shown = focusTree ? [focusTree] : trees;
      shown.forEach((t) => {
        const n = trees.indexOf(t) + 1;
        const icon = L.divIcon({
          className: "tree-map-pin",
          html: focusTree ? "" : `<span>${n}</span>`,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });
        const marker = L.marker([t.lat, t.lon], { icon, title: t.name, alt: t.name }).addTo(map!);
        const label = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = t.name;
        label.append(strong, document.createElement("br"), t.place);
        if (!focusTree) {
          const a = document.createElement("a");
          a.href = t.href;
          a.textContent = "阅读文章";
          label.append(document.createElement("br"), a);
        }
        marker.bindPopup(label);
      });

      if (focusTree) {
        map.setView([focusTree.lat, focusTree.lon], 15);
      } else if (regions[0]) {
        map.fitBounds(regions[0].bounds, { padding: [24, 24] });
      } else if (trees.length > 0) {
        map.fitBounds(
          L.latLngBounds(trees.map((t) => [t.lat, t.lon] as [number, number])),
          { padding: [36, 36], maxZoom: 13 }
        );
      }
    });
    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
    };
  }, [trees, focus, regions]);

  return (
    <>
      <div ref={el} className={focus ? "tree-map tree-map-focus" : "tree-map"} />
      {regions.length > 1 && (
        <div className="tree-map-regions" role="group" aria-label="切换地图范围">
          {regions.map((r) => (
            <button
              key={r.label}
              type="button"
              aria-pressed={region === r.label}
              onClick={() => {
                setRegion(r.label);
                mapRef.current?.fitBounds(r.bounds, { padding: [24, 24] });
              }}
            >
              {r.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
