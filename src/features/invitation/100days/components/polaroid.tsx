import type { ReactNode } from "react";
import styles from "../styles/scrapbook.module.css";
import type { InvitationImage } from "../types/invitation";
import { InvitationPhoto } from "./invitation-photo";
import type { StickerName } from "./sticker";

type PolaroidProps = {
  image: InvitationImage;
  placeholder?: StickerName;
  className?: string;
  children?: ReactNode;
};

export function Polaroid({ image, placeholder, className = "", children }: PolaroidProps) {
  return (
    <div className={`${styles.polaroid} ${className}`}>
      <InvitationPhoto {...image} placeholder={placeholder} />
      {children}
    </div>
  );
}
