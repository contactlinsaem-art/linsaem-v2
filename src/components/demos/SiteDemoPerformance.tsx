import Image from "next/image";
import type { CSSProperties } from "react";
import { Bebas_Neue } from "next/font/google";
import { ArrowUpRight, AtSign, Check, GraduationCap, Mail, MapPin, Plus, Trophy } from "lucide-react";
import { Counter } from "@/components/modeles/shared/Counter";
import { LienExterne } from "./LienExterne";
import type { DemoClient } from "@/content/demos";

const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--perf-titre" });
const titre = "[font-family:var(--perf-titre)] uppercase leading-[0.9] tracking-[0.01em]";
const label = "text-sm font-medium text-[var(--p)]";

const bouton = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5";
const boutonOr = `${bouton} bg-[var(--p)] text-[var(--sur-p)]`;
const boutonContour = `${bouton} border border-white/30 text-white hover:bg-white/10`;

/**
 * Maquette « performance » : coachs sportifs et salles. Fond sombre, titres XXL en capitales,
 * étiquettes entre parenthèses, offres en cartes, 4 raisons, étapes, FAQ et double appel à l'action.
 * Inspirée des modèles de coachs « dark » (type Fightness sur Framer), adaptée au prospect.
 */
export function SiteDemoPerformance({ demo }: { demo: DemoClient }) {
  const fond = demo.couleurs.fond ?? "#101122";
  const style = {
    "--p": demo.couleurs.principale,
    "--sur-p": demo.couleurs.surPrincipale ?? "#111111",
    "--fond": fond,
    "--t": demo.couleurs.texte ?? "#f4f1e8",
    "--carte": `color-mix(in srgb, white 5%, ${fond})`,
  } as CSSProperties;
  const [principal, secondaire] = demo.liens ?? [];
  const { contact } = demo;
  const [motCle, ...reste] = demo.nom.split(" ");
  const l = demo.libelles ?? {};

  const ctaPrincipal = principal ? (
    <LienExterne href={principal.url} className={boutonOr}>
      {principal.libelle} <ArrowUpRight aria-hidden="true" className="size-4" />
    </LienExterne>
  ) : (
    <a href="#contact" className={boutonOr}>{demo.appelAction}</a>
  );

  return (
    <div className={`${bebas.variable} bg-[var(--fond)] text-[var(--t)]`} style={style}>
      {/* Hero */}
      <section id="accueil" className="relative isolate flex min-h-[94vh] flex-col overflow-hidden">
        {demo.photoPrincipale && (
          <Image src={demo.photoPrincipale.src} alt={demo.photoPrincipale.alt} fill priority sizes="100vw" className="slow-zoom -z-20 object-cover" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--fond)] via-[var(--fond)]/75 to-[var(--fond)]/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[var(--fond)] to-transparent" />

        <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-6">
          <a href="#accueil" className="leading-none">
            <span className={`${titre} block text-4xl`}>{motCle}</span>
            {reste.length > 0 && <span className="block text-[0.6rem] tracking-[0.45em] text-[var(--p)] uppercase">{reste.join(" ")}</span>}
          </a>
          <nav aria-label={`Menu ${demo.nom}`} className="hidden items-center gap-8 text-sm font-medium lg:flex">
            <a href="#coach" className="hover:text-[var(--p)]">Ton coach</a>
            <a href="#offres" className="hover:text-[var(--p)]">Accompagnements</a>
            <a href="#methode" className="hover:text-[var(--p)]">Méthode</a>
            <a href="#faq" className="hover:text-[var(--p)]">FAQ</a>
          </nav>
          <div className="hidden sm:block">{ctaPrincipal}</div>
        </header>

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-20">
          <p className="fade-up inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-sm backdrop-blur">
            <GraduationCap aria-hidden="true" className="size-4 text-[var(--p)]" /> {demo.surtitre}
          </p>
          <h1 className={`fade-up ${titre} mt-6 text-[clamp(4.5rem,13vw,11rem)] [animation-delay:100ms]`}>
            {demo.accroche}
            {demo.accrocheEmphase && (
              <>
                <br />
                <span className="text-[var(--p)]">{demo.accrocheEmphase}</span>
              </>
            )}
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-[var(--t)]/80 [animation-delay:200ms]">{demo.introduction}</p>
          <div className="fade-up mt-9 flex flex-wrap gap-3 [animation-delay:300ms]">
            {ctaPrincipal}
            {secondaire && (
              <LienExterne href={secondaire.url} className={boutonContour}>
                {secondaire.libelle}
              </LienExterne>
            )}
          </div>
        </div>
      </section>

      {/* Bandeau */}
      {demo.atouts?.length ? (
        <div aria-hidden="true" className="overflow-hidden border-y border-white/10 bg-[var(--p)] py-4 text-[var(--sur-p)]">
          <div className="marquee">
            {[0, 1].map((i) => (
              <span key={i} className={`${titre} px-4 text-4xl whitespace-nowrap`}>
                {demo.atouts!.map((a) => (
                  <span key={a}>
                    {a} <span className="mx-5">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {/* Le coach */}
      <section id="coach" className="mx-auto grid max-w-7xl scroll-mt-6 gap-14 px-5 py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[var(--carte)]">
          {demo.apropos.photo && (
            <Image src={demo.apropos.photo.src} alt={demo.apropos.photo.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />
          )}
          <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[var(--fond)]/85 p-5 backdrop-blur">
            <p className={`${titre} text-3xl`}>{demo.nom}</p>
            <p className="text-sm text-[var(--t)]/70">{demo.metier} · {demo.ville}</p>
          </div>
        </div>
        <div>
          <p className={label}>(Ton coach)</p>
          <h2 className={`${titre} mt-3 text-6xl sm:text-7xl`}>{demo.apropos.titre}</h2>
          {demo.apropos.paragraphes.map((p) => (
            <p key={p} className="mt-5 text-lg leading-relaxed text-[var(--t)]/75">{p}</p>
          ))}
          {demo.chiffres?.length ? (
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-4">
              {demo.chiffres.map((c) => (
                <div key={c.libelle} className="flex flex-col bg-[var(--fond)] p-5">
                  <dt className="text-xs text-[var(--t)]/65">{c.libelle}</dt>
                  <dd className={`${titre} order-first text-5xl text-[var(--p)]`}>
                    <Counter value={c.valeur} suffix={c.suffixe} />
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          {demo.parcours?.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {demo.parcours.map((p, i) => (
                <div key={p.titre} className="rounded-2xl bg-[var(--carte)] p-5 ring-1 ring-white/5">
                  <p className="flex items-center gap-2 text-sm font-semibold text-[var(--p)]">
                    {i === 0 ? <GraduationCap aria-hidden="true" className="size-4" /> : <Trophy aria-hidden="true" className="size-4" />} {p.titre}
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-[var(--t)]/75">
                    {p.elements.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Offres */}
      {demo.offres?.length ? (
        <section id="offres" className="scroll-mt-6 bg-[var(--carte)]">
          <div className="mx-auto max-w-7xl px-5 py-28">
            <p className={label}>(Je peux t&apos;aider)</p>
            <h2 className={`${titre} mt-3 max-w-3xl text-6xl sm:text-7xl`}>Un accompagnement à ta mesure</h2>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {demo.offres.map((o) => (
                <article
                  key={o.titre}
                  className={`flex flex-col rounded-3xl p-8 ${o.miseEnAvant ? "bg-[var(--p)] text-[var(--sur-p)]" : "bg-[var(--fond)] ring-1 ring-white/10"}`}
                >
                  {o.sousTitre && (
                    <p className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${o.miseEnAvant ? "bg-[var(--sur-p)] text-[var(--p)]" : "bg-white/10"}`}>{o.sousTitre}</p>
                  )}
                  <h3 className={`${titre} mt-6 text-5xl`}>{o.titre}</h3>
                  <p className={`mt-3 leading-relaxed ${o.miseEnAvant ? "opacity-85" : "text-[var(--t)]/70"}`}>{o.description}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                    {o.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${o.miseEnAvant ? "" : "text-[var(--p)]"}`} /> {p}
                      </li>
                    ))}
                  </ul>
                  {o.prix && <p className={`${titre} mt-6 text-4xl`}>{o.prix}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 4 raisons */}
      {demo.piliers?.length ? (
        <section className="mx-auto max-w-7xl px-5 py-28">
          <p className={label}>(Si tu veux…)</p>
          <h2 className={`${titre} mt-3 text-6xl sm:text-7xl`}>Un entraînement fait pour toi</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {demo.piliers.map((p, i) => (
              <div key={p.titre} className="bg-[var(--fond)] p-8">
                <span className={`${titre} text-6xl text-[var(--p)]/35`}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={`${titre} mt-6 text-3xl`}>{p.titre}</h3>
                <p className="mt-2 leading-relaxed text-[var(--t)]/70">{p.texte}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Méthode */}
      {demo.etapes?.length ? (
        <section id="methode" className="scroll-mt-6 border-y border-white/10">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-28 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-10 lg:self-start">
              <p className={label}>(Comment ça marche)</p>
              <h2 className={`${titre} mt-3 text-6xl sm:text-7xl`}>Simple, étape par étape</h2>
              <p className="mt-5 max-w-sm text-lg text-[var(--t)]/70">Pas de jugement, pas d&apos;objectif impossible : on avance à ton rythme.</p>
            </div>
            <ol className="space-y-4">
              {demo.etapes.map((e, i) => (
                <li key={e.titre} className="rounded-3xl bg-[var(--carte)] p-7 ring-1 ring-white/5">
                  <p className="text-sm font-semibold text-[var(--p)]">ÉTAPE {i + 1}.</p>
                  <h3 className={`${titre} mt-2 text-4xl`}>{e.titre}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--t)]/70">{e.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      {demo.faq?.length ? (
        <section id="faq" className="mx-auto max-w-4xl scroll-mt-6 px-5 py-28">
          <p className={`${label} text-center`}>(Des questions ?)</p>
          <h2 className={`${titre} mt-3 text-center text-6xl sm:text-7xl`}>Questions fréquentes</h2>
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {demo.faq.map((q) => (
              <details key={q.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {q.question}
                  <Plus aria-hidden="true" className="size-6 shrink-0 text-[var(--p)] transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-[var(--t)]/70">{q.reponse}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {/* Appel final */}
      <section id="contact" className="mx-auto max-w-7xl px-5 pb-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[var(--p)] px-8 py-16 text-[var(--sur-p)] sm:px-16">
          <p className="text-sm font-semibold">(Ta prochaine étape commence ici)</p>
          <h2 className={`${titre} mt-3 max-w-4xl text-7xl sm:text-8xl`}>{l.formulaire ?? demo.appelAction}</h2>
          {l.formulaireIntro && <p className="mt-5 max-w-xl text-lg opacity-85">{l.formulaireIntro}</p>}
          <div className="mt-10 flex flex-wrap gap-3">
            {(demo.liens ?? []).map((lien, i) => (
              <LienExterne
                key={lien.url}
                href={lien.url}
                className={`${bouton} ${i === 0 ? "bg-[var(--sur-p)] text-[var(--p)]" : "border border-current/40"}`}
              >
                {lien.libelle} <ArrowUpRight aria-hidden="true" className="size-4" />
              </LienExterne>
            ))}
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
            {contact.adresse && <li className="flex items-center gap-2"><MapPin aria-hidden="true" className="size-4" /> {contact.adresse}</li>}
            {contact.email && <li className="flex items-center gap-2"><Mail aria-hidden="true" className="size-4" /> {contact.email}</li>}
            {contact.instagram && <li className="flex items-center gap-2"><AtSign aria-hidden="true" className="size-4" /> {contact.instagram}</li>}
          </ul>
          <span aria-hidden="true" className={`${titre} pointer-events-none absolute -right-4 -bottom-10 text-[12rem] opacity-10 sm:text-[18rem]`}>
            {motCle}
          </span>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 pb-10 text-sm text-[var(--t)]/55">
        <p className={`${titre} text-3xl text-[var(--t)]`}>{demo.nom}</p>
        <p>
          {demo.metier} · {demo.contact.adresse ?? demo.ville}
        </p>
      </footer>
    </div>
  );
}
