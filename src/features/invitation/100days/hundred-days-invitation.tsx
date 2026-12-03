import { mainPreview } from "./data/main-preview";
import { mockInvitation } from "./data/mock-data";
import { EventSection } from "./sections/event";
import { FooterSection } from "./sections/footer";
import { GiftSection } from "./sections/gift";
import { GreetingSection } from "./sections/greeting";
import { GrowthTimelineSection } from "./sections/growth-timeline";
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
      <EventSection {...mockInvitation.event} />
      <GrowthTimelineSection {...mockInvitation.growthTimeline} />
      <GiftSection {...mockInvitation.gift} />
      <ShareSection {...mockInvitation.share} />
      <FooterSection {...mockInvitation.footer} />
    </main>
  );
}
