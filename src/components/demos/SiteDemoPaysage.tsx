import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Barlow_Condensed } from "next/font/google";
import { ArrowRight, AtSign, Building2, Check, Home, MapPin, Phone } from "lucide-react";
import { DemoForm } from "@/components/modeles/shared/DemoForm";
import type { DemoClient } from "@/content/demos";

const condensed = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--paysage-titre" });
const titre = "[font-family:var(--paysage-titre)] font-bold uppercase tracking-tight";

const bouton = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors";
const boutonPlein = `${bouton} bg-[var(--p)] text-[var(--sur-p)] hover:bg-[color-mix(in_srgb,var(--p)_85%,black)]`;
const surtitre = "text-xs font-semibold tracking-[0.25em] uppercase text-[var(--p)]";

/**
 * Maquette « paysage » : pour les artisans de l'extérieur et du bâtiment (paysagistes, maçons, piscinistes…).
 * Photo plein écran, pôles d'activité, déroulé du chantier, réalisations en mosaïque, zone d'intervention.
 */
export function SiteDemoPaysage({ demo }: { demo: DemoClient }) {
  const fond = demo.couleurs.fond ?? "#f6f5f0";
  const texte = demo.couleurs.texte ?? "#15201a";
  const style = {
    "--p": demo.couleurs.principale,
    "--sur-p": demo.couleurs.surPrincipale ?? "#ffffff",
    "--fond": fond,
    "--t": texte,
    "--sombre": `color-mix(in srgb, ${demo.couleurs.principale} 35%, #0b130e)`,
    "--clair": `color-mix(in srgb, ${demo.couleurs.principale} 8%, ${fond})`,
  } as CSSProperties;
  const { contact } = demo;
  const categories = demo.categoriesServices ?? [];
  const realisations = demo.realisations ?? [];

  return (
    <div className={`${condensed.variable} bg-[var(--fond)] text-[var(--t)]`} style={style}>
      {/* Hero plein écran */}
      <section id="accueil" className="relative isolate flex min-h-[92vh] flex-col overflow-hidden bg-[var(--sombre)] text-white">
        {demo.photoPrincipale && (
          <Image src={demo.photoPrincipale.src} alt={demo.photoPrincipale.alt} fill priority sizes="100vw" className="slow-zoom -z-20 object-cover" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--sombre)]/95 via-[var(--sombre)]/70 to-black/10" />

        <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-6">
          <a href="#accueil" className="leading-none">
            <span className={`${titre} block text-3xl`}>{demo.nom}</span>
            <span className="mt-1 block text-[0.65rem] tracking-[0.35em] text-white/70 uppercase">{demo.metier}</span>
          </a>
          <nav aria-label={`Menu ${demo.nom}`} className="hidden items-center gap-8 text-sm font-medium lg:flex">
            <a href="#prestations" className="hover:text-white/70">Prestations</a>
            {realisations.length > 0 && <a href="#realisations" className="hover:text-white/70">Réalisations</a>}
            <a href="#entreprise" className="hover:text-white/70">L&apos;entreprise</a>
            <a href="#contact" className={boutonPlein}>
              <Phone aria-hidden="true" className="size-4" /> {contact.telephone ?? demo.appelAction}
            </a>
          </nav>
        </header>

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-10 pb-16">
          <p className="fade-up flex items-center gap-2 text-sm font-semibold tracking-[0.25em] text-white/80 uppercase">
            <MapPin aria-hidden="true" className="size-4" /> {demo.surtitre ?? `${demo.metier} · ${demo.ville}`}
          </p>
          <h1 className={`fade-up ${titre} mt-6 max-w-4xl text-5xl leading-[0.92] [animation-delay:100ms] sm:text-7xl lg:text-8xl`}>
            {demo.accroche}
          </h1>
          <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/85 [animation-delay:200ms]">{demo.introduction}</p>
          <div className="fade-up mt-10 flex flex-wrap gap-3 [animation-delay:300ms]">
            <a href="#contact" className={boutonPlein}>
              {demo.appelAction} <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a href="#realisations" className={`${bouton} border border-white/50 hover:bg-white/10`}>
              Voir nos réalisations
            </a>
          </div>
        </div>

        {demo.atouts?.length ? (
          <div className="border-t border-white/15 bg-black/20 backdrop-blur-sm">
            <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-10 gap-y-3 px-6 py-5 text-sm font-medium">
              {demo.atouts.map((a) => (
                <li key={a} className="flex items-center gap-2">
                  <Check aria-hidden="true" className="size-4 text-[color-mix(in_srgb,var(--p)_45%,white)]" /> {a}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {/* Pôles d'activité */}
      {categories.length > 0 && (
        <section id="prestations" className="mx-auto max-w-7xl scroll-mt-6 px-6 pt-24 pb-12">
          <div className="max-w-2xl">
            <p className={surtitre}>Nos métiers</p>
            <h2 className={`${titre} mt-3 text-5xl sm:text-6xl`}>Trois savoir-faire, un seul interlocuteur</h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {categories.map((c) => {
              const visuel = demo.services.find((s) => s.categorie === c.valeur && s.photo)?.photo;
              const liste = demo.services.filter((s) => s.categorie === c.valeur);
              return (
                <article key={c.valeur} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--clair)]">
                    {visuel && (
                      <Image src={visuel.src} alt={visuel.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    )}
                    <span className={`${titre} absolute bottom-4 left-5 rounded-full bg-[var(--p)] px-4 py-1 text-xl text-[var(--sur-p)]`}>{c.libelle}</span>
                  </div>
                  <div className="p-7">
                    {c.description && <p className="leading-relaxed text-[var(--t)]/80">{c.description}</p>}
                    <ul className="mt-5 space-y-2 border-t border-black/5 pt-5 text-sm font-medium">
                      {liste.map((s) => (
                        <li key={s.titre} className="flex items-center gap-2">
                          <Check aria-hidden="true" className="size-4 shrink-0 text-[var(--p)]" /> {s.titre}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Détail des prestations */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-24" {...(categories.length === 0 ? { id: "prestations" } : {})}>
        <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
          {demo.services.map((s, i) => (
            <article key={s.titre} className="flex gap-5 border-t border-[var(--t)]/10 pt-6">
              <span className={`${titre} text-4xl text-[var(--p)]/40`}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className={`${titre} text-2xl`}>{s.titre}</h3>
                <p className="mt-2 leading-relaxed text-[var(--t)]/75">{s.description}</p>
                {s.prix && <p className="mt-2 text-sm font-semibold text-[var(--p)]">{s.prix}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* L'entreprise */}
      <section id="entreprise" className="scroll-mt-6 bg-[var(--clair)]">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--sombre)] lg:order-last">
            {demo.apropos.photo && (
              <Image src={demo.apropos.photo.src} alt={demo.apropos.photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            )}
          </div>
          <div>
            <p className={surtitre}>L&apos;entreprise</p>
            <h2 className={`${titre} mt-3 text-5xl sm:text-6xl`}>{demo.apropos.titre}</h2>
            {demo.apropos.paragraphes.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-[var(--t)]/80">{p}</p>
            ))}
            {demo.clienteles?.length ? (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {demo.clienteles.map((c, i) => (
                  <div key={c.titre} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                    {i === 0 ? (
                      <Home aria-hidden="true" className="size-6 text-[var(--p)]" />
                    ) : (
                      <Building2 aria-hidden="true" className="size-6 text-[var(--p)]" />
                    )}
                    <h3 className={`${titre} mt-3 text-2xl`}>{c.titre}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--t)]/75">{c.texte}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Déroulé */}
      {demo.etapes?.length ? (
        <section className="bg-[var(--sombre)] text-white">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <p className="text-xs font-semibold tracking-[0.25em] text-white/60 uppercase">Comment ça se passe</p>
            <h2 className={`${titre} mt-3 text-5xl sm:text-6xl`}>Votre projet en {demo.etapes.length} étapes</h2>
            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {demo.etapes.map((e, i) => (
                <li key={e.titre} className="border-t border-white/20 pt-6">
                  <span className={`${titre} text-6xl text-[color-mix(in_srgb,var(--p)_50%,white)]`}>{i + 1}</span>
                  <h3 className={`${titre} mt-3 text-2xl`}>{e.titre}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{e.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Réalisations en mosaïque */}
      {realisations.length > 0 && (
        <section id="realisations" className="mx-auto max-w-7xl scroll-mt-6 px-6 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={surtitre}>Réalisations</p>
              <h2 className={`${titre} mt-3 text-5xl sm:text-6xl`}>Nos derniers chantiers</h2>
            </div>
            {contact.instagram && (
              <p className="flex items-center gap-2 text-sm font-medium text-[var(--t)]/70">
                <AtSign aria-hidden="true" className="size-4" /> Plus de projets sur Instagram : {contact.instagram}
              </p>
            )}
          </div>
          <div className="mt-12 grid auto-rows-[18rem] gap-4 md:grid-cols-3">
            {realisations.map((r, i) => (
              <article
                key={r.titre}
                className={`group relative overflow-hidden rounded-2xl bg-[var(--sombre)] text-white ${i === 0 ? "md:col-span-2 md:row-span-2" : ""} ${i > 0 && i === realisations.length - 1 ? dernierEtire(realisations.length) : ""}`}
              >
                {r.photo && (
                  <Image
                    src={r.photo.src}
                    alt={r.photo.alt}
                    fill
                    sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  {r.lieu && <p className="text-xs font-semibold tracking-[0.25em] text-white/70 uppercase">{r.lieu}</p>}
                  <h3 className={`${titre} mt-1 ${i === 0 ? "text-4xl" : "text-2xl"}`}>{r.titre}</h3>
                  <p className={`mt-2 leading-relaxed text-white/85 ${i === 0 ? "max-w-lg" : "line-clamp-3 text-sm"}`}>{r.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Zone + devis */}
      <section id="contact" className="scroll-mt-6 bg-[var(--p)] text-[var(--sur-p)]">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] uppercase opacity-75">Devis gratuit</p>
            <h2 className={`${titre} mt-3 text-5xl sm:text-6xl`}>Parlons de votre extérieur</h2>
            {contact.telephone && (
              <p className={`${titre} mt-8 flex items-center gap-3 text-4xl sm:text-5xl`}>
                <Phone aria-hidden="true" className="size-8" /> {contact.telephone}
              </p>
            )}
            {demo.zones?.length ? (
              <div className="mt-10">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <MapPin aria-hidden="true" className="size-4" /> Zone d&apos;intervention
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {demo.zones.map((z) => (
                    <li key={z} className="rounded-full border border-current/30 px-4 py-1.5 text-sm">{z}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {contact.horaires?.length ? (
              <ul className="mt-8 space-y-1 text-sm opacity-85">
                {contact.horaires.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="rounded-2xl bg-white p-8 text-[var(--t)] shadow-xl sm:p-10">
            <h3 className={`${titre} text-3xl`}>Demande de devis</h3>
            <p className="mt-2 text-sm text-[var(--t)]/70">Décrivez votre projet : nous vous recontactons rapidement.</p>
            <div className="mt-6">
              <DemoForm submitLabel={demo.appelAction} submitClassName={`${boutonPlein} w-full`} noteClassName="text-[var(--t)]/60">
                <Champ id="paysage-nom" label="Nom" autoComplete="name" />
                <Champ id="paysage-tel" label="Téléphone" type="tel" autoComplete="tel" />
                <div>
                  <label htmlFor="paysage-type" className="mb-1.5 block text-sm font-medium">Type de projet</label>
                  <select id="paysage-type" className="w-full rounded-lg border border-black/15 bg-white px-3 py-2.5">
                    {(demo.categoriesServices ?? []).map((c) => (
                      <option key={c.valeur}>{c.libelle}</option>
                    ))}
                    <option>Autre</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="paysage-message" className="mb-1.5 block text-sm font-medium">Votre projet</label>
                  <textarea id="paysage-message" rows={3} className="w-full rounded-lg border border-black/15 px-3 py-2.5" />
                </div>
              </DemoForm>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[var(--sombre)] text-white/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm">
          <p className={`${titre} text-2xl text-white`}>{demo.nom}</p>
          <p>
            {demo.metier} · {demo.ville}
          </p>
        </div>
      </footer>
    </div>
  );
}

/** Mosaïque sans trou : la première réalisation occupe 2 × 2 cases, la dernière s'étire pour compléter sa ligne. */
function dernierEtire(total: number): string {
  const reste = (total - 3) % 3;
  if (total < 4 || reste === 0) return "";
  return reste === 1 ? "md:col-span-3" : "md:col-span-2";
}

function Champ({ id, label, type = "text", autoComplete }: { id: string; label: string; type?: string; autoComplete?: string }): ReactNode {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} type={type} autoComplete={autoComplete} className="w-full rounded-lg border border-black/15 px-3 py-2.5" />
    </div>
  );
}
