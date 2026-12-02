import { Polaroid } from "../components/polaroid";
import { Sticker } from "../components/sticker";
import styles from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function GreetingSection({ heading, message, image, signature }: InvitationContent["greeting"]) {
  return (
    <section id="greeting" className={`${styles.section} ${styles.letter}`}>
      <h2 className={styles.heading}>{heading}</h2>
      <div className={styles.letterSpread}>
        <Polaroid image={image} placeholder="heart" className={styles.letterPhoto} />
        <div className={styles.letterBody}>
          <p>{message}</p>
          <span className={styles.signature}>{signature}</span>
          <div className={styles.letterStickers}>
            <Sticker name="heart" />
            <Sticker name="cake" />
          </div>
        </div>
      </div>
    </section>
  );
}
