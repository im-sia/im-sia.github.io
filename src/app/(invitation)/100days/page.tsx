import type { Metadata } from "next";
import { invitationShare } from "@/features/invitation/100days/data/share";
import { HundredDaysInvitation } from "@/features/invitation/100days/hundred-days-invitation";

const { title, description, url, image } = invitationShare;
const socialImage = { url: image.url, width: image.width, height: image.height, alt: image.alt };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "ko_KR", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function HundredDaysPage() {
  return <HundredDaysInvitation />;
}
