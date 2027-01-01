import Image from "next/image";
import Link from "next/link";
import { buildPhotoAlt, type PlantPhoto } from "@/lib/loadPhotos";
import type { ExternalPhoto } from "@/data/externalPhotos";

// 带实拍图的卡片；没有实拍图时可用外部授权图片（角标注明作者），都没有时显示名称首字作为占位
export default function PhotoCard({
  href,
  title,
  subtitle,
  photo,
  externalPhoto,
  plant,
  badge,
  sizes = "(max-width: 640px) 50vw, 240px",
  preload = false,
}: {
  href: string;
  title: string;
  subtitle?: string;
  photo?: PlantPhoto;
  externalPhoto?: ExternalPhoto;
  // 图片所属植物，用于生成 alt 文本
  plant?: { nameCn: string; nameLatin?: string };
  badge?: string;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <Link href={href} className={photo || externalPhoto ? "photo-card" : "photo-card photo-card-empty"}>
      <span className="photo-card-media">
        {photo && plant ? (
          <Image
            src={photo.src}
            alt={buildPhotoAlt(photo, plant)}
            width={photo.width}
            height={photo.height}
            sizes={sizes}
            preload={preload}
          />
        ) : externalPhoto ? (
          <Image
            src={externalPhoto.src}
            alt={`${title}（外部图片）`}
            width={externalPhoto.width}
            height={externalPhoto.height}
            sizes={sizes}
            preload={preload}
          />
        ) : (
          <span className="photo-card-initial" aria-hidden="true">
            {title.slice(0, 1)}
          </span>
        )}
        {badge && <span className="photo-card-badge">{badge}</span>}
        {!photo && externalPhoto && (
          <span className="photo-card-credit">
            图 {externalPhoto.author} / {externalPhoto.license}
          </span>
        )}
      </span>
      <span className="photo-card-body">
        <strong>{title}</strong>
        {subtitle && <span className="photo-card-sub">{subtitle}</span>}
      </span>
    </Link>
  );
}
