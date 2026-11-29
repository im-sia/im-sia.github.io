import type { InvitationContent } from "../types/invitation";

export function ShareSection({ heading, title, description }: InvitationContent["share"]) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <p className="font-medium">{title}</p>
      <p>{description}</p>
    </section>
  );
}
