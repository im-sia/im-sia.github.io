import Image from "next/image";
import styles from "../styles/scrapbook.module.css";

export type StickerName =
  | "bear" | "rabbit" | "heart" | "flower" | "star" | "crown" | "cake"
  | "camera" | "car" | "dino" | "envelope" | "pin" | "tree";

export function Sticker({ name, className = "" }: { name: StickerName; className?: string }) {
  return (
    <Image
      src={`/100days/stickers/${name}.svg`}
      alt=""
      width={72}
      height={72}
      className={`${styles.sticker} ${className}`}
      unoptimized
    />
  );
}
