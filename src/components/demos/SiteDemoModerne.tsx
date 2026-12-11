import Image from "next/image";
import type { CSSProperties } from "react";
import { Bricolage_Grotesque, Instrument_Serif } from "next/font/google";
import { ArrowUpRight, AtSign, CalendarHeart, Clock, MapPin, Phone, Plus, Sparkles } from "lucide-react";
import { DemoForm } from "@/components/modeles/shared/DemoForm";
import type { DemoClient } from "@/content/demos";

const grotesk = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--moderne-titre" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--moderne-accent" });
const titre = "[font-family:var(--moderne-titre)] font-extrabold tracking-[-0.04em]";
const accent = "[font-family:var(--moderne-accent)] font-normal italic tracking-normal";

const pilule = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5";
const pilulePleine = `${pilule} bg-[var(--p)] text-[var(--sur-p)]`;
const etiquette = "inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-[var(--t)] backdrop-blur";

/**
 * Maquette « moderne » : beauté, bien-être, commerces de proximité.
 * Grande typographie grotesque mêlée d'italiques, cartes très arrondies, carte des tarifs façon menu,
 * galerie à défilement horizontal, questions fréquentes et grand appel à réserver.
 */
export function SiteDemoModerne({ demo }: { demo: DemoClient }) {
  const fond = demo.couleurs.fond ?? "#faf6f2";
  const texte = demo.couleurs.texte ?? "#1f1416";
  const style = {
    "--p": demo.couleurs.principale,
    "--sur-p": demo.couleurs.surPrincipale ?? "#ffffff",
    "--fond": fond,
    "--t": texte,
    "--carte": `color-mix(in srgb, ${demo.couleurs.principale} 6%, white)`,
    "--rose": `color-mix(in srgb, ${demo.couleurs.principale} 14%, ${fond})`,
  } as CSSProperties;
  const l = demo.libelles ?? {};
  const { contact } = demo;
  const categories = demo.categoriesServices ?? [];
  const realisations = demo.realisations ?? [];
  // « À partir de » : prix le plus bas de la première catégorie (les poses), pas des options ni des déposes.
  const prixMin = demo.services
    .filter((s) => !categories.length || s.categorie === categories[0]!.valeur)
    .map((s) => (s.prix && !s.prix.trim().startsWith("+") ? parseFloat(s.prix.replace(",", ".")) : NaN))
    .filter((n) => !Number.isNaN(n))
    .sort((a, b) => a - b)[0];
  const vedettes = demo.services.filter((s) => s.photo).slice(0, 3);

  return (
    <div className={`${grotesk.variable} ${serif.variable} bg-[var(--fond)] text-[var(--t)]`} style={style}>
      {/* En-tête */}
      <header className="sticky top-0 z-30 bg-[var(--fond)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4">
          <a href="#accueil" className={`${titre} text-2xl`}>
            {demo.nom.toLowerCase()}
            <span className="text-[var(--p)]">.</span>
          </a>
          <nav aria-label={`Menu ${demo.nom}`} className="hidden items-center gap-1 rounded-full bg-white/70 p-1 text-sm font-medium shadow-sm ring-1 ring-black/5 md:flex">
            {[
              ["#carte", l.services ?? "Tarifs"],
              ["#poses", l.realisations ?? "Réalisations"],
              ["#esprit", l.apropos ?? "À propos"],
              ...(demo.faq?.length ? [["#faq", "FAQ"]] : []),
            ].map(([href, label]) => (
              <a key={href} href={href} className="rounded-full px-4 py-2 hover:bg-[var(--rose)]">
                {label}
              </a>
            ))}
          </nav>
          <a href="#reserver" className={pilulePleine}>
            {demo.appelAction}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="accueil" className="mx-auto grid max-w-7xl gap-6 px-5 pt-6 pb-16 lg:grid-cols-[1.15fr_1fr] lg:items-stretch">
        <div className="flex flex-col justify-between rounded-[2rem] bg-[var(--rose)] p-8 sm:p-12">
          <p className="fade-up inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium">
            <MapPin aria-hidden="true" className="size-4 text-[var(--p)]" /> {demo.surtitre ?? `${demo.metier} · ${demo.ville}`}
          </p>
          <h1 className={`fade-up ${titre} mt-10 text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.88] [animation-delay:100ms]`}>
            {demo.accroche}
            {demo.accrocheEmphase && (
              <>
                <br />
                <span className={`${accent} text-[var(--p)]`}>{demo.accrocheEmphase}</span>
              </>
            )}
          </h1>
          <div className="fade-up mt-10 [animation-delay:200ms]">
            <p className="max-w-md text-lg leading-relaxed text-[var(--t)]/75">{demo.introduction}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#reserver" className={pilulePleine}>
                {demo.appelAction} <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a href="#carte" className={`${pilule} bg-white ring-1 ring-black/10`}>
                Voir les tarifs
              </a>
            </div>
          </div>
        </div>
        <div className="relative min-h-[28rem] overflow-hidden rounded-[2rem] bg-[var(--p)]">
          {demo.photoPrincipale && (
            <Image src={demo.photoPrincipale.src} alt={demo.photoPrincipale.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="slow-zoom object-cover" />
          )}
          <div className="absolute top-5 left-5 flex flex-wrap gap-2">
            {(demo.atouts ?? []).slice(0, 2).map((a) => (
              <span key={a} className={etiquette}>
                <Sparkles aria-hidden="true" className="size-3.5 text-[var(--p)]" /> {a}
              </span>
            ))}
          </div>
          {prixMin !== undefined && (
            <div className="absolute right-5 bottom-5 rounded-3xl bg-white p-5 shadow-xl">
              <p className="text-xs font-semibold tracking-wider text-[var(--t)]/60 uppercase">À partir de</p>
              <p className={`${titre} text-4xl text-[var(--p)]`}>{prixMin} €</p>
            </div>
          )}
        </div>
      </section>

      {/* Bandeau défilant */}
      {demo.atouts?.length ? (
        <div aria-hidden="true" className="overflow-hidden bg-[var(--p)] py-5 text-[var(--sur-p)]">
          <div className="marquee">
            {[0, 1].map((i) => (
              <span key={i} className={`${titre} px-4 text-3xl whitespace-nowrap`}>
                {demo.atouts!.map((a) => (
                  <span key={a}>
                    {a} <span className={`${accent} mx-4`}>✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {/* Prestations vedettes en mosaïque */}
      {vedettes.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-24">
          <h2 className={`${titre} max-w-3xl text-5xl leading-[0.95] sm:text-6xl`}>
            {demo.metier}, <span className={`${accent} text-[var(--p)]`}>avec soin</span>
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {vedettes.map((s, i) => (
              <article
                key={s.titre}
                className={`group relative min-h-[22rem] overflow-hidden rounded-[2rem] bg-[var(--carte)] ${i === 0 ? "md:col-span-2 md:row-span-2 md:min-h-[36rem]" : ""}`}
              >
                <Image src={s.photo!.src} alt={s.photo!.alt} fill sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 rounded-3xl bg-white/90 p-5 backdrop-blur">
                  <div>
                    <h3 className={`${titre} text-2xl`}>{s.titre}</h3>
                    {i === 0 && <p className="mt-1 max-w-md text-sm text-[var(--t)]/70">{s.description}</p>}
                  </div>
                  {s.prix && <span className="shrink-0 rounded-full bg-[var(--p)] px-3 py-1 text-sm font-semibold text-[var(--sur-p)]">{s.prix}</span>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* La carte des tarifs */}
      <section id="carte" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className={`${titre} text-6xl sm:text-7xl`}>{l.services ?? "Tarifs"}</h2>
            {l.servicesIntro && <p className="mt-5 max-w-sm text-lg text-[var(--t)]/70">{l.servicesIntro}</p>}
            <a href="#reserver" className={`${pilulePleine} mt-8`}>
              <CalendarHeart aria-hidden="true" className="size-4" /> {demo.appelAction}
            </a>
          </div>
          <div className="space-y-6">
            {(categories.length ? categories : [{ valeur: "", libelle: "Prestations" }]).map((c) => {
              const liste = demo.services.filter((s) => (c.valeur ? s.categorie === c.valeur : true));
              if (!liste.length) return null;
              return (
                <div key={c.libelle} className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-black/5 sm:p-9">
                  <h3 className={`${accent} text-3xl text-[var(--p)]`}>{c.libelle}</h3>
                  <ul className="mt-4 divide-y divide-black/5">
                    {liste.map((s) => (
                      <li key={s.titre} className="py-4">
                        <div className="flex items-baseline gap-3">
                          <span className="text-lg font-semibold">{s.titre}</span>
                          <span aria-hidden="true" className="flex-1 border-b border-dotted border-[var(--t)]/25" />
                          {s.prix && <span className={`${titre} text-xl`}>{s.prix}</span>}
                        </div>
                        <p className="mt-1 max-w-lg text-sm text-[var(--t)]/65">{s.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Galerie défilante */}
      {realisations.length > 0 && (
        <section id="poses" className="scroll-mt-24 bg-[var(--t)] py-24 text-[var(--fond)]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5">
            <h2 className={`${titre} text-5xl sm:text-6xl`}>
              {l.realisations ?? "Réalisations"} <span className={`${accent} text-[color-mix(in_srgb,var(--p)_40%,white)]`}>✦</span>
            </h2>
            {contact.instagram && (
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm">
                <AtSign aria-hidden="true" className="size-4" /> {contact.instagram}
              </p>
            )}
          </div>
          <div className="mx-auto mt-12 flex max-w-7xl snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none]">
            {realisations.map((r) => (
              <article key={r.titre} className="w-[78vw] shrink-0 snap-start sm:w-[22rem]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white/10">
                  {r.photo && <Image src={r.photo.src} alt={r.photo.alt} fill sizes="(min-width: 640px) 22rem, 78vw" className="object-cover" />}
                </div>
                <h3 className={`${titre} mt-5 text-2xl`}>{r.titre}</h3>
                <p className="mt-1 text-sm text-white/65">{r.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* L'esprit */}
      <section id="esprit" className="mx-auto grid max-w-7xl scroll-mt-24 gap-6 px-5 py-24 lg:grid-cols-2">
        <div className="relative min-h-[26rem] overflow-hidden rounded-[2rem] bg-[var(--p)]">
          {demo.apropos.photo && <Image src={demo.apropos.photo.src} alt={demo.apropos.photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
        </div>
        <div className="flex flex-col justify-center rounded-[2rem] bg-[var(--carte)] p-8 sm:p-12">
          <p className="text-sm font-semibold tracking-wider text-[var(--p)] uppercase">{l.apropos ?? "À propos"}</p>
          <h2 className={`${titre} mt-4 text-5xl leading-[0.95]`}>{demo.apropos.titre}</h2>
          {demo.apropos.paragraphes.map((p) => (
            <p key={p} className="mt-5 text-lg leading-relaxed text-[var(--t)]/75">{p}</p>
          ))}
          {demo.atouts?.length ? (
            <ul className="mt-8 flex flex-wrap gap-2">
              {demo.atouts.map((a) => (
                <li key={a} className="rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-black/5">{a}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {/* FAQ */}
      {demo.faq?.length ? (
        <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-5 pb-24">
          <h2 className={`${titre} text-center text-5xl sm:text-6xl`}>
            Questions <span className={`${accent} text-[var(--p)]`}>fréquentes</span>
          </h2>
          <div className="mt-10 space-y-3">
            {demo.faq.map((q) => (
              <details key={q.question} className="group rounded-3xl bg-white p-6 ring-1 ring-black/5 open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {q.question}
                  <Plus aria-hidden="true" className="size-5 shrink-0 text-[var(--p)] transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 leading-relaxed text-[var(--t)]/75">{q.reponse}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {/* Réserver */}
      <section id="reserver" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-10">
        <div className="grid gap-10 rounded-[2.5rem] bg-[var(--p)] p-8 text-[var(--sur-p)] sm:p-14 lg:grid-cols-2">
          <div>
            <h2 className={`${titre} text-6xl leading-[0.9] sm:text-7xl`}>
              {l.formulaire ?? demo.appelAction}
            </h2>
            {l.formulaireIntro && <p className="mt-6 max-w-md text-lg opacity-85">{l.formulaireIntro}</p>}
            <ul className="mt-10 space-y-3">
              {contact.adresse && (
                <li className="flex items-center gap-3"><MapPin aria-hidden="true" className="size-5" /> {contact.adresse}</li>
              )}
              {contact.telephone && (
                <li className="flex items-center gap-3"><Phone aria-hidden="true" className="size-5" /> {contact.telephone}</li>
              )}
              {contact.instagram && (
                <li className="flex items-center gap-3"><AtSign aria-hidden="true" className="size-5" /> {contact.instagram}</li>
              )}
              {contact.horaires?.map((h) => (
                <li key={h} className="flex items-center gap-3"><Clock aria-hidden="true" className="size-5" /> {h}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-white p-7 text-[var(--t)] sm:p-9">
            <DemoForm submitLabel={demo.appelAction} submitClassName={`${pilulePleine} w-full justify-center`} noteClassName="text-[var(--t)]/55">
              <Champ id="moderne-nom" label="Prénom" autoComplete="given-name" />
              <Champ id="moderne-tel" label="Téléphone" type="tel" autoComplete="tel" />
              {categories.length > 0 && (
                <div>
                  <label htmlFor="moderne-presta" className="mb-1.5 block text-sm font-semibold">Prestation</label>
                  <select id="moderne-presta" className="w-full rounded-2xl border-0 bg-[var(--fond)] px-4 py-3 ring-1 ring-black/10">
                    {demo.services.map((s) => (
                      <option key={s.titre}>{s.titre}</option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label htmlFor="moderne-message" className="mb-1.5 block text-sm font-semibold">{l.message ?? "Message"}</label>
                <textarea id="moderne-message" rows={3} className="w-full rounded-2xl border-0 bg-[var(--fond)] px-4 py-3 ring-1 ring-black/10" />
              </div>
            </DemoForm>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-10 text-sm text-[var(--t)]/60">
        <p className={`${titre} text-3xl text-[var(--t)]`}>
          {demo.nom.toLowerCase()}
          <span className="text-[var(--p)]">.</span>
        </p>
        <p>
          {demo.metier} · {demo.ville}
        </p>
      </footer>
    </div>
  );
}

function Champ({ id, label, type = "text", autoComplete }: { id: string; label: string; type?: string; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}</label>
      <input id={id} type={type} autoComplete={autoComplete} className="w-full rounded-2xl border-0 bg-[var(--fond)] px-4 py-3 ring-1 ring-black/10" />
    </div>
  );
}
