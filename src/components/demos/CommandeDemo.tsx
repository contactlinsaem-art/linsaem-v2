import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { entreprise } from "@/content/entreprise";
import { formules, formatPrix } from "@/content/offres";
import { formatDate, type DemoClient } from "@/content/demos";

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

/** Section finale : l'offre proposée et l'invitation à commander. */
export function CommandeDemo({ demo }: { demo: DemoClient }) {
  const formule = formules.find((f) => f.id === demo.formule);
  if (!formule) return null;
  return (
    <section aria-labelledby="commande-titre" className="bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">{entreprise.nom} · Agence de création web</p>
          <h2 id="commande-titre" className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Ce site peut être en ligne pour {demo.nom}.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Cette page est une maquette préparée pour vous. Textes, photos, couleurs et rubriques s&apos;ajustent ensemble avant la mise
            en ligne : vous validez, nous publions sur votre propre nom de domaine.
          </p>
          <ol className="mt-8 space-y-3 text-slate-200">
            {["Vous commandez en un clic ci-contre", "Nous échangeons sur vos textes et vos photos", "Votre site est en ligne, hébergé et maintenu"].map(
              (etape, i) => (
                <li key={etape} className="flex items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">{i + 1}</span>
                  {etape}
                </li>
              ),
            )}
          </ol>
        </div>

        <div className="rounded-3xl bg-white p-8 text-slate-900 shadow-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-violet-700">Formule proposée : {formule.nom}</p>
          <p className="mt-3">
            <span className="text-5xl font-bold">{formatPrix(formule.prixMensuelTTC)}</span>
            <span className="text-slate-500"> TTC / mois</span>
          </p>
          <p className="mt-1 text-sm text-slate-500">+ {formatPrix(formule.fraisMiseEnServiceTTC)} TTC de mise en service, une seule fois</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {formule.caracteristiques.map((c) => (
              <li key={c} className="flex gap-2.5">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-violet-700" /> {c}
              </li>
            ))}
          </ul>
          <Link
            href={lienCommande(demo)}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-slate-700"
          >
            Commander ce site <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <a
            href={`tel:${entreprise.telephone.lien}`}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold hover:border-slate-900"
          >
            <Phone aria-hidden="true" className="size-4" /> Une question ? {entreprise.telephone.affichage}
          </a>
          {demo.expireLe && (
            <p className="mt-4 text-center text-xs text-slate-500">Maquette visible jusqu&apos;au {formatDate(demo.expireLe)}.</p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Bouton flottant sur mobile, pour commander depuis n'importe quel endroit de la page. */
export function BoutonFlottant({ demo }: { demo: DemoClient }) {
  return (
    <Link
      href={lienCommande(demo)}
      className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 font-semibold text-white shadow-2xl sm:hidden"
    >
      Commander ce site <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}
