import Image from "next/image";

import type { InvitationImage } from "../types/invitation";

export function InvitationPhoto({ src, alt }: InvitationImage) {
  return (
    <div className="relative grid aspect-[4/3] w-full place-items-center border p-3 text-center">
      {src ? <Image src={src} alt={alt} fill className="object-cover" /> : <span>{alt}</span>}
    </div>
  );
}
