import Link from "next/link";
import PhotoFigure from "@/app/components/PhotoFigure";
import ExternalPhotoFigure from "@/app/components/ExternalPhotoFigure";
import { getExternalPhoto, ownPhotoReplacing } from "@/lib/externalPhotos";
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

// 外部授权图片（data/externalPhotos.ts）。同一植物、同一部位有了本站实拍图后，自动改为显示实拍图。
export function ArticleExternalPhoto({ id, alt, note }: { id: string; alt: string; note?: string }) {
  const external = getExternalPhoto(id);
  if (!external) return null;
  const own = ownPhotoReplacing(external);
  if (own && findPlant(own.plant)) return <ArticlePhoto file={own.file} note={note} />;
  return (
    <div className="article-photo">
      <ExternalPhotoFigure photo={external} alt={alt} sizes="(max-width: 768px) 100vw, 560px" />
      {note && <p className="article-photo-note">{note}</p>}
    </div>
  );
}
