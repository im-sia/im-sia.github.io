import { Sticker } from "../components/sticker";
import styles from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function LocationSection({ heading, venue, address, transport, parking }: InvitationContent["location"]) {
  return (
    <section className={`${styles.section} ${styles.location}`}>
      <h2 className={styles.heading}>{heading}</h2>
      <div className={styles.mapPaper}>
        <Sticker name="pin" />
        <p>지도 미리보기 준비 중</p>
        <Sticker name="car" className={styles.mapCar} />
        <Sticker name="tree" className={styles.mapTree} />
      </div>
      <p className={styles.venue}>{venue}</p>
      <address className="not-italic">{address}</address>
      <dl className={styles.directions}>
        <div>
          <dt>교통</dt>
          <dd>{transport}</dd>
        </div>
        <div>
          <dt>주차</dt>
          <dd>{parking}</dd>
        </div>
      </dl>
      <div className={styles.inactiveActions}>
        <button type="button" disabled className={styles.paperButton}>지도 열기 준비 중</button>
        <button type="button" disabled className={styles.paperButton}>주차 지도 준비 중</button>
      </div>
    </section>
  );
}
