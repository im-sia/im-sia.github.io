import { Sticker } from "../components/sticker";
import styles from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function FooterSection({ heading, message, brand }: InvitationContent["footer"]) {
  return (
    <footer id="footer" className={`${styles.section} ${styles.footer}`}>
      <h2 className={styles.footerTitle}>{heading}</h2>
      <p className="whitespace-pre-line">{message}</p>
      <div className={styles.footerStickers}>
        <Sticker name="heart" />
        <Sticker name="flower" />
      </div>
      <p lang="en" className={styles.brand}>{brand}</p>
    </footer>
  );
}
