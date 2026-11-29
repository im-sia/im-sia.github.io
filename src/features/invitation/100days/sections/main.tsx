import { InvitationPhoto } from "../components/invitation-photo";
import type { InvitationContent } from "../types/invitation";

export function MainSection({ title, subtitle, image }: InvitationContent["main"]) {
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p>{subtitle}</p>
      <InvitationPhoto {...image} />
    </section>
  );
}
