import { Polaroid } from "../components/polaroid";
import { Sticker } from "../components/sticker";
import styles from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function ProfileSection({ heading, name, description, image }: InvitationContent["profile"]) {
  return (
    <section className={`${styles.section} ${styles.profile}`}>
      <div className={styles.profileSpread}>
        <Polaroid image={image} placeholder="star" className={styles.profilePhoto} clipped />
        <div className={styles.profileMemo}>
          <Sticker name="rabbit" className={styles.profileRabbit} />
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.profileName}>{name}</p>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}
