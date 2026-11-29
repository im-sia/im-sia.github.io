import type { InvitationContent } from "../types/invitation";

export function FooterSection({ heading, message }: InvitationContent["footer"]) {
  return (
    <footer className="space-y-2">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <p className="whitespace-pre-line">{message}</p>
    </footer>
  );
}
