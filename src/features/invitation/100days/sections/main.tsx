import Image from "next/image";
import { MainMenu } from "../components/main-menu";
import styles from "../styles/main.module.css";
import type { InvitationContent } from "../types/invitation";

export type MainProps = Omit<InvitationContent["main"], "coverTitle"> & {
  event: Pick<InvitationContent["calendar"], "dateTime" | "displayDateTime">;
  venue?: string;
  address?: string;
  closingLines: [string, string];
};

const stickerPath = "/100days/stickers";
const stickers = [
  { name: "flower-pink", className: "cover-flower-pink", width: 209, height: 205 },
  { name: "accent-lines", className: "cover-rays", width: 191, height: 193 },
  { name: "bear", className: "cover-bear", width: 349, height: 363 },
  { name: "crown", className: "cover-crown", width: 372, height: 282 },
];

export function MainSection({ title, subtitle, scrollLabel, image, closingLines }: MainProps) {
  return (
    <div className={styles.frame}>
      <section className={styles.hero} id="cover" aria-labelledby="birthday-cover">
        <div className={styles["hero-content"]}>
          <div className={styles["note-row"]}>
            <div className={`${styles["cover-note"]} ${styles.paper}`}>
              <h1 id="birthday-cover">
                {title}<br />
                {subtitle}<br />
                {closingLines[0]}<br />
                <em>{closingLines[1]}</em>
              </h1>
              <Image
                className={styles["note-heart"]}
                src={`${stickerPath}/heart-pink.svg`}
                alt=""
                width={34}
                height={36}
                loading="eager"
              />
            </div>
            <Image
              className={`${styles.sticker} ${styles["cover-flower-blue"]}`}
              src={`${stickerPath}/flower-blue-sticker.svg`}
              alt=""
              width={240}
              height={235}
              loading="eager"
            />
          </div>
        </div>
        {image.src && (
          <Image className={styles["hero-photo"]} src={image.src} alt={image.alt} width={939} height={920} loading="eager" />
        )}
        {stickers.map(({ name, className, width, height }) => (
          <Image
            key={name}
            className={`${styles.sticker} ${styles[className]}`}
            src={`${stickerPath}/${name}-sticker.svg`}
            alt=""
            width={width}
            height={height}
            loading="eager"
          />
        ))}
        <MainMenu />
        <a className={styles["scroll-down"]} href="#greeting" aria-label={scrollLabel}>⌄</a>
      </section>
    </div>
  );
}
