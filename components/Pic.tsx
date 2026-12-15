import type { CSSProperties } from "react";
import type { Img } from "@/lib/content";

type Props = {
  img: Img;
  alt: string;
  sizes?: string;
  eager?: boolean;
  pos?: string;
  className?: string;
  style?: CSSProperties;
};

/** Pre-optimised WebP with an optional small variant. No runtime image service is used. */
export default function Pic({ img, alt, sizes = "50vw", eager, pos, className, style }: Props) {
  const srcSet = img.small ? `${img.small} ${img.sw}w, ${img.src} ${img.w}w` : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={img.w}
      height={img.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className ? `pic ${className}` : "pic"}
      style={{ objectPosition: pos, ...style }}
    />
  );
}
