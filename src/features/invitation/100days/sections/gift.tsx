import { Sticker } from "../components/sticker";
import styles from "../styles/gift.module.css";
import scrapbook from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function GiftSection({ heading, message }: InvitationContent["gift"]) {
  return (
    <section id="gift" className={`${scrapbook.section} ${styles.gift}`} aria-labelledby="gift-heading">
      <h2 id="gift-heading" className={`${scrapbook.heading} ${scrapbook.sectionTitle} ${styles.heading}`}>{heading}</h2>
      <div className={styles.message}>
        <p>{message}</p>
        <Sticker name="heart" className={styles.heart} />
      </div>
      <p className={styles.note}>계좌 정보는 추후 안내 예정입니다.</p>
    </section>
  );
}
