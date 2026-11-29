import type { InvitationContent } from "../types/invitation";

export function ProfileSection({ heading, name, description }: InvitationContent["profile"]) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <p className="font-medium">{name}</p>
      <p>{description}</p>
    </section>
  );
}
