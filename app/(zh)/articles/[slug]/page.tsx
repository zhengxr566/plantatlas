import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import JsonLd from "@/app/components/JsonLd";
import { articles, getArticle } from "@/data/articles";
import { absoluteUrl, loadPhotos } from "@/lib/loadPhotos";
import { loadShowcasePlants } from "@/lib/showcase";
import { articleMeta, SITE_URL } from "@/lib/structuredData";
import { articleBodies } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const url = `${SITE_URL}/articles/${slug}`;
  return {
    title: `${article.title}｜Plant Atlas World`,
    description: article.description,
    alternates: { canonical: url },
    openGraph: { type: "article", title: article.title, description: article.description, url },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  const Body = articleBodies[slug];
  if (!article || !Body) notFound();

  const showcase = loadShowcasePlants();
  const related = article.plants
    .map((s) => showcase.find((p) => p.slug === s))
    .filter((p) => p !== undefined);
  const images = article.image
    ? [absoluteUrl(article.image)]
    : loadPhotos()
        .filter((p) => article.plants.includes(p.plant))
        .slice(0, 6)
        .map((p) => absoluteUrl(p.src));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: `${SITE_URL}/articles/${slug}`,
    datePublished: article.published,
    ...articleMeta([article.updated]),
    ...(images.length ? { image: images } : {}),
    inLanguage: "zh-CN",
  };

  return (
    <AtlasLayout>
      <JsonLd data={jsonLd} />
      <Breadcrumb
        items={[{ name: "首页", href: "/" }, { name: "文章", href: "/articles" }, { name: article.title }]}
      />
      <article className="article">
        <h1>{article.title}</h1>
        <p className="article-date">
          发布于 <time dateTime={article.published}>{article.published}</time>
          {article.updated !== article.published && (
            <>
              {" · "}更新于 <time dateTime={article.updated}>{article.updated}</time>
            </>
          )}
        </p>
        <Body />
      </article>

      {related.length > 0 && (
        <>
          <h2>文中提到的植物</h2>
          <ul className="plant-link-chips">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/plant/${p.slug}`} className="plant-link-chip">
                  <strong>{p.nameCn}</strong>
                  <span>{p.family}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </AtlasLayout>
  );
}
