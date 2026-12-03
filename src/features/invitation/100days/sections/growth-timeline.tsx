import { Polaroid } from "../components/polaroid";
import { Sticker } from "../components/sticker";
import styles from "../styles/growth-timeline.module.css";
import scrapbook from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function GrowthTimelineSection({ heading, milestones }: InvitationContent["growthTimeline"]) {
  return (
    <section id="growth" className={`${scrapbook.section} ${styles.timeline}`} aria-labelledby="growth-heading">
      <h2 id="growth-heading" className={`${scrapbook.heading} ${scrapbook.sectionTitle} ${styles.heading}`}>{heading}</h2>
      <ol className={styles.list}>
        {milestones.map(({ date, label, title, description, image }) => (
          <li key={label}>
            <Polaroid className={styles.card} image={image ?? { alt: `${label} 사진 자리` }}>
              {date
                ? <time className={styles.label} dateTime={date}>{label}</time>
                : <span className={styles.label}>{label}</span>}
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.description}>{description}</p>
            </Polaroid>
          </li>
        ))}
      </ol>
      <Sticker name="flower" className={styles.flower} />
      <Sticker name="star" className={styles.star} />
      <Sticker name="heart" className={styles.heart} />
    </section>
  );
}
