import styles from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function CountdownSection({ heading, message }: InvitationContent["countdown"]) {
  return (
    <section className={`${styles.section} ${styles.countdown}`}>
      <div className={styles.countdownMemo}>
        <h2 className={styles.countdownTitle}>{heading}</h2>
        <p aria-hidden="true" className={styles.countdownNumber}>D − --</p>
        <p>{message}</p>
      </div>
    </section>
  );
}
