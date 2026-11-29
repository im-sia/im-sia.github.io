import type { InvitationContent } from "../types/invitation";

export function CalendarSection({ heading, dateTime, displayDateTime }: InvitationContent["calendar"]) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <p><time dateTime={dateTime}>{displayDateTime}</time></p>
    </section>
  );
}
