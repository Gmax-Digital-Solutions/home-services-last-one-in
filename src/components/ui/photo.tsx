import Image from "next/image";
import { images, type ImageKey } from "@/config/images";

/**
 * A cropped photo that fills its box. Give the box its size and corners with `className`.
 * `sizes` tells the browser how wide the photo is shown, so it can pick a small enough file.
 */
export function Photo({
  image,
  sizes,
  alt,
  preload,
  still,
  className = "",
  imageClassName = "",
}: {
  image: ImageKey;
  sizes: string;
  /** Only when the usual description doesn't fit. Empty means it's decoration. */
  alt?: string;
  preload?: boolean;
  /** Doesn't move as the page scrolls. */
  still?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  const photo = images[image];
  return (
    <div className={`relative overflow-clip bg-pool ${still ? "" : "settle"} ${className}`}>
      <Image
        src={photo.src}
        alt={alt ?? photo.alt}
        fill
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        sizes={sizes}
        className={`object-cover ${imageClassName}`}
        style={{ objectPosition: photo.focus }}
      />
    </div>
  );
}
