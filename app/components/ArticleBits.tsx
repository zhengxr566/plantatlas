import Link from "next/link";
import PhotoFigure from "@/app/components/PhotoFigure";
import { loadPhotos } from "@/lib/loadPhotos";
import { loadShowcasePlants } from "@/lib/showcase";

// 文章正文里用的小组件：植物链接和实拍图。只链接到有页面的植物，避免出现 404 链接。

function findPlant(slug: string) {
  return loadShowcasePlants().find((p) => p.slug === slug);
}

export function PlantLink({ slug, children }: { slug: string; children?: React.ReactNode }) {
  const plant = findPlant(slug);
  if (!plant) return <>{children}</>;
  return (
    <Link href={`/plant/${plant.slug}`} className="link">
      {children ?? plant.nameCn}
    </Link>
  );
}

export function ArticlePhoto({ file, note }: { file: string; note?: string }) {
  const photo = loadPhotos().find((p) => p.file === file);
  const plant = photo && findPlant(photo.plant);
  if (!photo || !plant) return null;
  return (
    <div className="article-photo">
      <PhotoFigure photo={photo} plant={plant} showTags={false} sizes="(max-width: 768px) 100vw, 560px" />
      {note && <p className="article-photo-note">{note}</p>}
    </div>
  );
}
