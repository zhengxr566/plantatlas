import Link from "next/link";
import TreeMap from "@/app/components/TreeMap";
import { formatCoord, mapTrees, storyTrees } from "@/data/storyTrees";

// 名树文章里的“位置”一节：以这棵树为中心的地图 + 文字坐标（data/storyTrees.ts）
export default function TreeLocation({ id }: { id: string }) {
  const tree = storyTrees.find((t) => t.id === id);
  if (!tree) return null;
  return (
    <>
      <h2>位置</h2>
      <TreeMap trees={mapTrees([tree])} focus={tree.id} />
      <p className="tree-map-caption">
        {tree.place}（{formatCoord(tree)}）{tree.coordNote && `。${tree.coordNote}`}。底图：OpenStreetMap。其他名树见
        <Link href="/trees" className="link">名树地图</Link>。
      </p>
    </>
  );
}
