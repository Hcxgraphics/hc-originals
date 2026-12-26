import { getImageProps } from "next/image";

/** Gives local raster images in exported markup next/image responsive sources. */
export function optimiseImages(html: string): string {
  return html.replace(/<img\b[^>]*?\ssrc="(\/[^"]+\.(?:png|jpe?g|webp))"[^>]*>/g, (tag: string, src: string) => {
    if (/\ssrcset=/.test(tag)) return tag;
    const { props } = getImageProps({ src, alt: "", fill: true, quality: 90, sizes: "(max-width: 768px) 100vw, 1200px" });
    return tag.replace("<img", `<img srcset="${props.srcSet}" sizes="${props.sizes}"`);
  });
}
