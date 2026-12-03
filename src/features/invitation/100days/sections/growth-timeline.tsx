import { Polaroid } from "../components/polaroid";
import { Sticker } from "../components/sticker";
import styles from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function GrowthTimelineSection({ heading, milestones }: InvitationContent["growthTimeline"]) {
  return (
    <section id="growth" className={`${styles.section} ${styles.timeline}`}>
      <h2 className={styles.heading}>{heading}</h2>
      <ol className={styles.timelineList}>
        {milestones.map(({ date, label, title, description, image }) => (
          <li key={`${date}-${title}`}>
            <Polaroid image={image ?? { alt: "성장 기록 사진 자리" }}>
              <time dateTime={date} className={styles.milestoneLabel}>{label}</time>
              <h3 className={styles.milestoneTitle}>{title}</h3>
              <p className={styles.milestoneDescription}>{description}</p>
            </Polaroid>
          </li>
        ))}
      </ol>
      <Sticker name="dino" className={styles.timelineDino} />
      <Sticker name="flower" className={styles.timelineFlower} />
    </section>
  );
}
