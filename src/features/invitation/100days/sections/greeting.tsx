import Image from "next/image";
import styles from "../styles/greeting.module.css";
import scrapbook from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

const stickers = "/100days/stickers";

export function GreetingSection({ heading, message, image, signature }: InvitationContent["greeting"]) {
  return (
    <section id="greeting" className={styles.greeting} aria-labelledby="greeting-heading">
      <h2 id="greeting-heading" className={`${scrapbook.sectionTitle} ${styles.heading}`}>{heading}</h2>
      <div className={styles.spread}>
        {image.src && (
          <figure className={styles.polaroid}>
            <Image src={image.src} width={288} height={402} alt={image.alt} unoptimized />
            <Image className={styles.tape} src={`${stickers}/tape-blue.svg`} width={100} height={37} alt="" unoptimized />
          </figure>
        )}

        <div className={styles.letter}>
          {message.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className={styles.signature}>
            {signature}
            <span className={styles.cakeGroup} aria-hidden="true">
              <Image className={styles.rays} src={`${stickers}/cake-rays.svg`} width={65} height={52} alt="" unoptimized />
              <Image className={styles.cake} src={`${stickers}/cake.svg`} width={116} height={112} alt="" unoptimized />
            </span>
          </p>
        </div>

        <Image className={styles.hearts} src={`${stickers}/heart-double.svg`} width={104} height={94} alt="" unoptimized />
      </div>
    </section>
  );
}
