import Image from "next/image";
import { ShareActions } from "../components/share-actions";
import { Sticker } from "../components/sticker";
import { invitationShare } from "../data/share";
import styles from "../styles/share.module.css";
import scrapbook from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function ShareSection({ heading, message }: InvitationContent["share"]) {
  const { image } = invitationShare;

  return (
    <section id="share" className={`${scrapbook.section} ${styles.share}`} aria-labelledby="share-heading">
      <h2 id="share-heading" className={`${scrapbook.heading} ${scrapbook.sectionTitle} ${styles.heading}`}>{heading}</h2>
      <div className={styles.spread}>
        <figure className={styles.photo}>
          <Image src={image.path} alt={image.alt} width={image.width} height={image.height} />
          <Image className={styles.tape} src="/100days/stickers/tape-blue.svg" width={100} height={37} alt="" />
          <Sticker name="heart" className={styles.heart} />
        </figure>
        <div className={styles.content}>
          <div className={styles.note}>
            <p>{message}</p>
            <Sticker name="envelope" className={styles.envelope} />
          </div>
          <ShareActions />
        </div>
      </div>
    </section>
  );
}
