import type { InvitationContent } from "../types/invitation";

export function LocationSection({ heading, venue, address, transport, parking }: InvitationContent["location"]) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <p className="font-medium">{venue}</p>
      <address className="not-italic">{address}</address>
      <dl className="space-y-2">
        <div>
          <dt className="font-medium">교통</dt>
          <dd>{transport}</dd>
        </div>
        <div>
          <dt className="font-medium">주차</dt>
          <dd>{parking}</dd>
        </div>
      </dl>
    </section>
  );
}
