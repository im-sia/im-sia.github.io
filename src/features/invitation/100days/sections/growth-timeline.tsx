import { InvitationPhoto } from "../components/invitation-photo";
import type { InvitationContent } from "../types/invitation";

export function GrowthTimelineSection({ heading, milestones }: InvitationContent["growthTimeline"]) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <ol className="space-y-4">
        {milestones.map(({ date, title, description, image }) => (
          <li key={`${date}-${title}`} className="space-y-1">
            <time dateTime={date}>{date}</time>
            <h3 className="font-medium">{title}</h3>
            <p>{description}</p>
            {image && <InvitationPhoto {...image} />}
          </li>
        ))}
      </ol>
    </section>
  );
}
