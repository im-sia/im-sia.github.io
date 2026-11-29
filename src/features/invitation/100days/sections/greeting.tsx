import type { InvitationContent } from "../types/invitation";

export function GreetingSection({ heading, message }: InvitationContent["greeting"]) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <p className="whitespace-pre-line">{message}</p>
    </section>
  );
}
