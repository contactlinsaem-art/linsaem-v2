import Link from "next/link";
import { entreprise } from "@/content/entreprise";
import type { DemoClient } from "@/content/demos";

/** Lien vers le formulaire de contact, prérempli avec la formule et la maquette. */
export function lienCommande(demo: DemoClient): string {
  return `/contact?type=vitrine&formule=${demo.formule}&maquette=${demo.slug}`;
}

/** Bandeau LINSAEM en haut de la maquette. */
export function BandeauDemo({ demo }: { demo: DemoClient }) {
  return (
    <div className="relative z-40 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-slate-950 px-4 py-2.5 text-center text-sm text-white">
      <p>
        <strong>Aperçu de votre futur site</strong>
        <span className="text-slate-300"> — maquette réalisée pour {demo.nom} par {entreprise.nom}</span>
      </p>
      {demo.variantes && demo.variantes.length > 1 && (
        <nav aria-label="Versions de la maquette" className="flex items-center gap-1 rounded-full bg-white/10 p-1 text-xs">
          {demo.variantes.map((v) => (
            <Link
              key={v.slug}
              href={`/demo/${v.slug}`}
              aria-current={v.slug === demo.slug ? "page" : undefined}
              className={`rounded-full px-3 py-1 ${v.slug === demo.slug ? "bg-white font-semibold text-slate-900" : "text-slate-200 hover:text-white"}`}
            >
              {v.libelle}
            </Link>
          ))}
        </nav>
      )}
      <Link href={lienCommande(demo)} className="font-semibold text-violet-200 underline underline-offset-4 hover:text-white">
        Commander ce site →
      </Link>
    </div>
  );
}
