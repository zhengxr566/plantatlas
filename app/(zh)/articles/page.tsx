import type { Metadata } from "next";
import Link from "next/link";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import { articles } from "@/data/articles";
import { SITE_URL } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "植物谱系文章｜Plant Atlas World",
  description: "结合实拍照片，讲植物的分类、亲缘关系和容易混淆的地方。",
  alternates: { canonical: `${SITE_URL}/articles` },
};

export default function ArticlesPage() {
  const list = [...articles].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <AtlasLayout>
      <Breadcrumb items={[{ name: "首页", href: "/" }, { name: "文章" }]} />
      <h1>植物谱系文章</h1>
      <p>结合本站的实拍照片，讲植物的分类、亲缘关系，以及外形相似却并非近亲的植物。</p>
      <ul className="article-list">
        {list.map((a) => (
          <li key={a.slug}>
            <Link href={`/articles/${a.slug}`}>
              <strong>{a.title}</strong>
              <span>{a.description}</span>
              <time dateTime={a.published}>{a.published}</time>
            </Link>
          </li>
        ))}
      </ul>
    </AtlasLayout>
  );
}
