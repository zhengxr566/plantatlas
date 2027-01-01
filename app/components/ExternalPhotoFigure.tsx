import Image from "next/image";
import type { ExternalPhoto } from "@/data/externalPhotos";

// 外部授权图片（Wikimedia Commons 等）。按许可要求注明作者、许可协议和来源，并标明不是本站拍摄。
const LABELS = {
  zh: { photo: "图片", source: "来源", note: "非本站拍摄" },
  tw: { photo: "圖片", source: "來源", note: "非本站拍攝" },
  ja: { photo: "写真", source: "出典", note: "当サイト撮影ではありません" },
} as const;

// 署名、许可协议和来源
export function ExternalCredit({
  photo,
  lang = "zh",
}: {
  photo: ExternalPhoto;
  lang?: keyof typeof LABELS;
}) {
  const t = LABELS[lang];
  return (
    <span className="photo-credit">
      {t.photo}：{photo.author} ·{" "}
      <a href={photo.licenseUrl} target="_blank" rel="noopener nofollow license" className="link">
        {photo.license}
      </a>{" "}
      · {t.source}：
      <a href={photo.sourceUrl} target="_blank" rel="noopener nofollow" className="link">
        {photo.sourceName}
      </a>
      （{t.note}）
    </span>
  );
}

export default function ExternalPhotoFigure({
  photo,
  alt,
  caption,
  lang = "zh",
  sizes = "(max-width: 768px) 100vw, 50vw",
  preload = false,
}: {
  photo: ExternalPhoto;
  alt: string;
  caption?: string;
  lang?: keyof typeof LABELS;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <figure className="photo-figure photo-external" id={photo.id}>
      <a href={photo.sourceUrl} target="_blank" rel="noopener nofollow">
        <Image src={photo.src} alt={alt} width={photo.width} height={photo.height} sizes={sizes} preload={preload} />
      </a>
      <figcaption>
        <span className="photo-caption">{caption ?? alt}</span>
        <ExternalCredit photo={photo} lang={lang} />
      </figcaption>
    </figure>
  );
}
