import { mainPreview } from "./data/main-preview";
import { mockInvitation } from "./data/mock-data";
import { CalendarSection } from "./sections/calendar";
import { CountdownSection } from "./sections/countdown";
import { FooterSection } from "./sections/footer";
import { GallerySection } from "./sections/gallery";
import { GreetingSection } from "./sections/greeting";
import { GrowthTimelineSection } from "./sections/growth-timeline";
import { LocationSection } from "./sections/location";
import { MainSection } from "./sections/main";
import { ProfileSection } from "./sections/profile";
import { ShareSection } from "./sections/share";
import coverStyles from "./styles/main.module.css";
import styles from "./styles/scrapbook.module.css";

export function HundredDaysInvitation() {
  return (
    <main className={`${styles.book} ${coverStyles.host}`}>
      <MainSection {...mainPreview} />
      <GreetingSection {...mockInvitation.greeting} />
      <ProfileSection {...mockInvitation.profile} />
      <div id="event" className={`${styles.eventSpread} ${styles.gingham}`}>
        <CalendarSection {...mockInvitation.calendar} venue={mockInvitation.location.venue} />
        <CountdownSection {...mockInvitation.countdown} />
      </div>
      <span id="growth" className={coverStyles.anchor} aria-hidden="true" />
      <GrowthTimelineSection {...mockInvitation.growthTimeline} />
      <span id="gallery" className={coverStyles.anchor} aria-hidden="true" />
      <GallerySection {...mockInvitation.gallery} />
      <span id="location" className={coverStyles.anchor} aria-hidden="true" />
      <LocationSection {...mockInvitation.location} />
      <span id="share" className={coverStyles.anchor} aria-hidden="true" />
      <ShareSection {...mockInvitation.share} />
      <FooterSection {...mockInvitation.footer} />
    </main>
  );
}
