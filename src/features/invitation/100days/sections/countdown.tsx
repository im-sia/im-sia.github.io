import type { InvitationContent } from "../types/invitation";

export function CountdownSection({ heading, message }: InvitationContent["countdown"]) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <p>{message}</p>
    </section>
  );
}
