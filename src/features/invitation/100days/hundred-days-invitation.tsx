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

export function HundredDaysInvitation() {
  return (
    <main className="mx-auto w-full max-w-md space-y-8 px-4 py-8 wrap-anywhere">
      <MainSection {...mockInvitation.main} />
      <GreetingSection {...mockInvitation.greeting} />
      <ProfileSection {...mockInvitation.profile} />
      <GrowthTimelineSection {...mockInvitation.growthTimeline} />
      <GallerySection {...mockInvitation.gallery} />
      <CalendarSection {...mockInvitation.calendar} />
      <CountdownSection {...mockInvitation.countdown} />
      <LocationSection {...mockInvitation.location} />
      <ShareSection {...mockInvitation.share} />
      <FooterSection {...mockInvitation.footer} />
    </main>
  );
}
