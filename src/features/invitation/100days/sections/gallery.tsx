import { Polaroid } from "../components/polaroid";
import styles from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

export function GallerySection({ heading, images }: InvitationContent["gallery"]) {
  return (
    <section className={`${styles.section} ${styles.gallery}`}>
      <div aria-hidden="true" className={`${styles.gingham} ${styles.galleryPatch}`} />
      <h2 className={styles.heading}>{heading}</h2>
      <ul className={styles.galleryList}>
        {images.map((image, index) => (
          <li key={image.src ?? image.alt}>
            <Polaroid image={image} clipped={index === 0} />
          </li>
        ))}
      </ul>
      <div className={styles.galleryNavigation}>
        <button type="button" disabled aria-label="이전 사진" className={styles.galleryArrow}>←</button>
        <span className={styles.galleryDots} aria-hidden="true">
          {images.map((image) => <span key={image.src ?? image.alt} className={styles.galleryDot} />)}
        </span>
        <button type="button" disabled aria-label="다음 사진" className={styles.galleryArrow}>→</button>
        <p className={styles.galleryStatus}>슬라이드 준비 중</p>
      </div>
    </section>
  );
}
