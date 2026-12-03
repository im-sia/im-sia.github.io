import Image from "next/image";
import { Sticker } from "../components/sticker";
import styles from "../styles/footer.module.css";
import scrapbook from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function FooterSection({ heading, message, signature }: InvitationContent["footer"]) {
  return (
    <footer id="footer" className={`${scrapbook.section} ${styles.footer}`} aria-labelledby="footer-heading">
      <h2 id="footer-heading" className={`${scrapbook.heading} ${scrapbook.sectionTitle} ${styles.heading}`}>{heading}</h2>
      <div className={styles.letter}>
        {message.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p className={styles.signature}>{signature}</p>
      </div>

      <Sticker name="heart" className={styles.heart} />
      <Image className={styles.flower} src="/100days/stickers/flower-blue-sticker.svg" width={72} height={72} alt="" />
      <Sticker name="star" className={styles.sparkle} />

      <div className={styles.credits} lang="en">
        <p>Made with love by <a href="https://arkd3x.github.io/" target="_blank" rel="noopener noreferrer">@arkd3x</a></p>
        <p>© 2026 ARKD3X. All rights reserved.</p>
      </div>
    </footer>
  );
}
