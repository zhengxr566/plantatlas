import Image from "next/image";
import Link from "next/link";
import { plantPart } from "@/data/parts";
import type { ComparePair } from "@/lib/generateComparePairs";
import { buildPhotoAlt } from "@/lib/loadPhotos";
import { isExternalPhoto, pairCover, pairSummary } from "@/lib/pairCover";

// 对比卡片：两种植物同一部位的照片左右并排
export default function PairCard({
  pair,
  part,
  large = false,
  preload = false,
}: {
  pair: ComparePair;
  // 指定用哪个部位的照片；不指定时按要点自动选择
  part?: string;
  large?: boolean;
  preload?: boolean;
}) {
  const cover = pairCover(pair, part);
  return (
    <Link href={`/compare/${pair.slug}`} className={large ? "pair-card pair-card-large" : "pair-card"}>
      {cover && (
        <span className="pair-media">
          {[
            { plant: pair.plantA, photo: cover.a },
            { plant: pair.plantB, photo: cover.b },
          ].map(({ plant, photo }) => (
            <span key={plant.slug} className="pair-half">
              <Image
                src={photo.src}
                alt={
                  isExternalPhoto(photo)
                    ? `${plantPart(plant.nameCn, cover.part.noun)}（${plant.nameLatin}）`
                    : buildPhotoAlt(photo, plant)
                }
                width={photo.width}
                height={photo.height}
                sizes={large ? "(max-width: 768px) 50vw, 320px" : "(max-width: 640px) 50vw, 200px"}
                preload={preload}
              />
              <span className="pair-name">
                <b>{plant.nameCn}</b>
                {isExternalPhoto(photo) && (
                  <small>
                    图 {photo.author} / {photo.license}
                  </small>
                )}
              </span>
            </span>
          ))}
        </span>
      )}
      <span className="pair-body">
        <strong>{pair.title}</strong>
        <span>{pairSummary(pair)}</span>
      </span>
    </Link>
  );
}
