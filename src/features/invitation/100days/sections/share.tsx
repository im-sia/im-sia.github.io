import { Sticker } from "../components/sticker";
import styles from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function ShareSection({ heading, title, description }: InvitationContent["share"]) {
  return (
    <section id="share" className={`${styles.section} ${styles.share}`}>
      <Sticker name="envelope" className={styles.shareSticker} />
      <h2 className={styles.heading}>{heading}</h2>
      <p className="font-semibold">{title}</p>
      <p>{description}</p>
      <button type="button" disabled className={styles.paperButton}>공유 준비 중</button>
    </section>
  );
}
