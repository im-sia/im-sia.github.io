import Image from "next/image";
import styles from "../styles/profile.module.css";
import scrapbook from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function ProfileSection({ heading, name, description, image }: InvitationContent["profile"]) {
  return (
    <section id="profile" className={styles.profile} aria-labelledby="profile-heading">
      <div className={styles.spread}>
        {image.src && (
          <figure className={styles.polaroid}>
            <Image className={styles.photo} src={image.src} width={288} height={255} alt={image.alt} unoptimized />
            <Image className={styles.clip} src="/100days/stickers/profile-clip.svg" width={54} height={88} alt="" unoptimized />
          </figure>
        )}

        <div className={styles.memo}>
          <h2 id="profile-heading" className={`${scrapbook.heading} ${scrapbook.sectionTitle}`}>{heading}</h2>
          <p className={styles.name}>{name}</p>
          <p className={styles.description}>{description}</p>
          <Image className={styles.rabbit} src="/100days/stickers/profile-rabbit.svg" width={100} height={110} alt="" unoptimized />
        </div>
      </div>
    </section>
  );
}
