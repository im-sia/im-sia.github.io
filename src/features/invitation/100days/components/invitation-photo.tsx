import Image from "next/image";
import styles from "../styles/scrapbook.module.css";
import type { InvitationImage } from "../types/invitation";
import { Sticker, type StickerName } from "./sticker";

type PhotoProps = InvitationImage & { placeholder?: StickerName };

export function InvitationPhoto({ src, alt, placeholder = "camera" }: PhotoProps) {
  return (
    <figure className={styles.photo}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(max-width: 540px) 54vw, 310px" className="object-cover" />
      ) : (
        <>
          <Sticker name={placeholder} className={styles.photoSticker} />
          <figcaption>{alt}</figcaption>
        </>
      )}
    </figure>
  );
}
