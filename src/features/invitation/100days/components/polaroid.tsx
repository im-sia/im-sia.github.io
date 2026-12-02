import type { ReactNode } from "react";
import styles from "../styles/scrapbook.module.css";
import type { InvitationImage } from "../types/invitation";
import { InvitationPhoto } from "./invitation-photo";
import type { StickerName } from "./sticker";

type PolaroidProps = {
  image: InvitationImage;
  placeholder?: StickerName;
  className?: string;
  clipped?: boolean;
  children?: ReactNode;
};

export function Polaroid({ image, placeholder, className = "", clipped, children }: PolaroidProps) {
  return (
    <div className={`${styles.polaroid} ${className}`}>
      {clipped && <span className={styles.clip} aria-hidden="true" />}
      <InvitationPhoto {...image} placeholder={placeholder} />
      {children}
    </div>
  );
}
