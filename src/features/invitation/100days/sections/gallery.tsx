import { InvitationPhoto } from "../components/invitation-photo";
import type { InvitationContent } from "../types/invitation";

export function GallerySection({ heading, images }: InvitationContent["gallery"]) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <ul className="grid grid-cols-2 gap-3">
        {images.map((image) => (
          <li key={image.src ?? image.alt} className="min-w-0">
            <InvitationPhoto {...image} />
          </li>
        ))}
      </ul>
    </section>
  );
}
