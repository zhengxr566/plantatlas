import type { Metadata } from "next";
import Link from "next/link";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import TreeMap, { type MapRegion } from "@/app/components/TreeMap";
import { formatCoord, mapTrees, storyTrees } from "@/data/storyTrees";
import { SITE_URL } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "名树地图：东京、日本和世界各地有故事的树｜Plant Atlas World",
  description:
    "在地图上标出东京的牛顿苹果树、精子发现银杏、首挂银杏、樱花标本木，广岛的被爆银杏，以及屋久岛绳文杉、谢尔曼将军树、斯里兰卡菩提树、牛顿故居苹果树、9·11 幸存者之树、泰内雷之树，附树种、位置坐标和介绍文章。",
  alternates: { canonical: `${SITE_URL}/trees` },
};

// 东京的几棵树相距只有几公里，默认先显示东京市区
const REGIONS: MapRegion[] = [
  { label: "东京市区", bounds: [[35.665, 139.735], [35.725, 139.765]] },
  { label: "日本全图", bounds: [[30.5, 129.5], [45.5, 146]] },
  { label: "世界", bounds: [[-5, -125], [60, 140]] },
];

export default function TreesPage() {
  return (
    <AtlasLayout>
      <Breadcrumb items={[{ name: "首页", href: "/" }, { name: "名树地图" }]} />
      <h1>名树地图</h1>
      <p>有历史故事的树。地图上的编号对应下方列表；每篇文章写明树种、位置、可查证的史实和参考资料。</p>
      <TreeMap trees={mapTrees()} regions={REGIONS} />
      <p className="tree-map-caption">底图：OpenStreetMap。可拖动、缩放，点击编号查看名称；用地图下方的按钮切换东京市区、日本全图和世界。</p>
      <ol className="tree-list">
        {storyTrees.map((t) => (
          <li key={t.id}>
            <Link href={`/articles/${t.article}`}>
              <strong>{t.name}</strong>
              <span className="tree-list-meta">
                {t.species}（<i>{t.latin}</i>）· {t.place} · {formatCoord(t)}
              </span>
              <span>{t.summary}</span>
            </Link>
          </li>
        ))}
      </ol>
      <p>想找街上的银杏、樱花、榉树等行道树，见<Link href="/street-trees" className="link">东京行道树地图</Link>。</p>
    </AtlasLayout>
  );
}
