import type { ReactNode } from "react";

/** Lien vers un outil réel du prospect (Calendly, formulaire…), ouvert dans un nouvel onglet. */
export function LienExterne({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}
