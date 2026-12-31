import Image from "next/image";
import type { PlantPhoto } from "@/lib/loadPhotos";

const TITLE = { zh: "读者投稿的照片", tw: "讀者投稿的照片", ja: "投稿いただいた写真" } as const;
const BY = { zh: "摄影", tw: "攝影", ja: "撮影" } as const;

// 读者投稿的照片：与本站实拍分开显示，注明投稿人
export default function ContributedPhotos({
  photos,
  lang,
  altFor,
  metaFor,
}: {
  photos: PlantPhoto[];
  lang: keyof typeof TITLE;
  altFor: (photo: PlantPhoto) => string;
  metaFor: (photo: PlantPhoto) => string;
}) {
  if (photos.length === 0) return null;
  return (
    <>
      <h2 id="contributed-photos">{TITLE[lang]}</h2>
      <div className="photo-gallery">
        {photos.map((photo) => (
          <figure key={photo.id} className="photo-figure" id={photo.id}>
            <a href={photo.src} target="_blank" rel="noopener">
              <Image
                src={photo.src}
                alt={altFor(photo)}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </a>
            <figcaption>
              <span className="photo-caption">{altFor(photo)}</span>
              <span className="photo-credit">
                {metaFor(photo)}
                {metaFor(photo) && " · "}
                {BY[lang]}：{photo.author}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
