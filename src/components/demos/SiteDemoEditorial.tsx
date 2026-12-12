import Image from "next/image";
import type { CSSProperties } from "react";
import { Anton, Fraunces } from "next/font/google";
import { ArrowUpRight, AtSign, Check, Mail, MapPin, Plus } from "lucide-react";
import { Counter } from "@/components/modeles/shared/Counter";
import { LienExterne } from "./LienExterne";
import type { DemoClient } from "@/content/demos";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--edito-titre" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "600"], style: ["italic"], variable: "--edito-accent" });
const titre = "[font-family:var(--edito-titre)] uppercase leading-[0.92] tracking-[0.005em]";
const accent = "[font-family:var(--edito-accent)] italic normal-case tracking-normal";

const pilule = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5";
const pilulePleine = `${pilule} bg-[var(--p)] text-[var(--sur-p)]`;
const arche = "rounded-t-[999px] rounded-b-3xl";

/**
 * Maquette « éditoriale » : coachs et accompagnements. Fond clair et chaleureux, titre condensé en
 * capitales mêlé d'italiques, photos en arche, chiffres, offres en colonnes, parcours, étapes, FAQ.
 * Inspirée des modèles « warm editorial » de coachs (type ColeStrong sur Framer), adaptée au prospect.
 */
export function SiteDemoEditorial({ demo }: { demo: DemoClient }) {
  const fond = demo.couleurs.fond ?? "#f6f1e6";
  const texte = demo.couleurs.texte ?? "#1c1d3a";
  const style = {
    "--p": demo.couleurs.principale,
    "--sur-p": demo.couleurs.surPrincipale ?? fond,
    "--fond": fond,
    "--t": texte,
    "--creme": `color-mix(in srgb, ${texte} 6%, ${fond})`,
  } as CSSProperties;
  const [principal, secondaire] = demo.liens ?? [];
  const { contact } = demo;
  const [motCle, ...reste] = demo.nom.split(" ");
  const l = demo.libelles ?? {};
  const premierChiffre = demo.chiffres?.[0];

  const ctaPrincipal = (classe: string) =>
    principal ? (
      <LienExterne href={principal.url} className={classe}>
        {principal.libelle} <ArrowUpRight aria-hidden="true" className="size-4" />
      </LienExterne>
    ) : (
      <a href="#contact" className={classe}>{demo.appelAction}</a>
    );

  return (
    <div className={`${anton.variable} ${fraunces.variable} bg-[var(--fond)] text-[var(--t)]`} style={style}>
      <header className="border-b border-[var(--t)]/10">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-6 px-5 py-5">
          <nav aria-label={`Menu ${demo.nom}`} className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#offres" className="hover:opacity-60">Accompagnements</a>
            <a href="#coach" className="hover:opacity-60">Le coach</a>
            <a href="#faq" className="hover:opacity-60">FAQ</a>
          </nav>
          <a href="#accueil" className="col-start-2 text-center leading-none">
            <span className={`${titre} text-3xl`}>{motCle}</span>
            {reste.length > 0 && <span className={`${titre} text-3xl text-[var(--t)]/45`}>{reste.join(" ")}</span>}
          </a>
          <div className="col-start-3 hidden justify-end md:flex">{ctaPrincipal(`${pilulePleine} px-5 py-2.5`)}</div>
        </div>
      </header>

      {/* Hero centré */}
      <section
        id="accueil"
        className="relative overflow-hidden px-5 pt-16 text-center sm:pt-24"
        style={{ backgroundImage: "radial-gradient(circle, color-mix(in srgb, var(--t) 14%, transparent) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      >
        <p className={`fade-up ${accent} text-xl text-[var(--t)]/70 sm:text-2xl`}>{demo.surtitre}</p>
        <h1 className={`fade-up ${titre} mx-auto mt-5 max-w-5xl text-[clamp(3.4rem,9vw,8.5rem)] [animation-delay:100ms]`}>
          {demo.accroche}
          {demo.accrocheEmphase && (
            <>
              {" "}
              <span className={`${accent} font-semibold`}>{demo.accrocheEmphase}</span>
            </>
          )}
        </h1>
        <p className="fade-up mx-auto mt-7 max-w-xl text-lg leading-relaxed text-[var(--t)]/75 [animation-delay:200ms]">{demo.introduction}</p>
        <div className="fade-up mt-9 flex flex-wrap items-center justify-center gap-4 [animation-delay:300ms]">
          {ctaPrincipal(pilulePleine)}
          {secondaire && (
            <LienExterne href={secondaire.url} className="text-sm font-semibold underline underline-offset-8">
              {secondaire.libelle}
            </LienExterne>
          )}
        </div>

        {/* Arches */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-3 items-end gap-3 sm:gap-6">
          <div className={`relative aspect-[3/4] overflow-hidden ${arche} bg-[var(--creme)]`}>
            {demo.photoPrincipale && (
              <Image src={demo.photoPrincipale.src} alt={demo.photoPrincipale.alt} fill priority sizes="33vw" className="object-cover object-[35%_50%]" />
            )}
          </div>
          <div className={`relative aspect-[3/4.6] overflow-hidden ${arche} bg-[var(--p)]`}>
            {demo.apropos.photo && <Image src={demo.apropos.photo.src} alt={demo.apropos.photo.alt} fill sizes="33vw" className="object-cover object-top" />}
          </div>
          <div className={`flex aspect-[3/4] flex-col items-center justify-center ${arche} bg-[var(--p)] px-3 text-[var(--sur-p)]`}>
            {premierChiffre && (
              <>
                <span className={`${titre} text-6xl sm:text-8xl`}>{premierChiffre.valeur}</span>
                <span className={`${accent} mt-2 text-lg sm:text-2xl`}>{premierChiffre.libelle}</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Chiffres */}
      {demo.chiffres?.length ? (
        <dl className="mx-auto grid max-w-7xl grid-cols-2 border-y border-[var(--t)]/10 lg:grid-cols-4">
          {demo.chiffres.map((c) => (
            <div key={c.libelle} className="flex flex-col border-[var(--t)]/10 px-5 py-10 text-center odd:border-r lg:border-r lg:last:border-r-0">
              <dt className={`${accent} text-lg text-[var(--t)]/70`}>{c.libelle}</dt>
              <dd className={`${titre} order-first text-6xl`}>
                <Counter value={c.valeur} suffix={c.suffixe} />
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {/* Pour qui / quoi / où */}
      {demo.clienteles?.length ? (
        <section className="mx-auto max-w-7xl px-5 py-24">
          <p className={`${accent} text-xl`}>Ma vision du coaching</p>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {demo.clienteles.map((c) => (
              <div key={c.titre} className="border-t-2 border-[var(--t)] pt-6">
                <h2 className={`${titre} text-4xl`}>{c.titre}</h2>
                <p className="mt-3 text-lg leading-relaxed text-[var(--t)]/75">{c.texte}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Offres */}
      {demo.offres?.length ? (
        <section id="offres" className="scroll-mt-6 bg-[var(--creme)]">
          <div className="mx-auto max-w-7xl px-5 py-24">
            <div className="text-center">
              <p className={`${accent} text-xl`}>Choisis ton rythme</p>
              <h2 className={`${titre} mt-3 text-6xl sm:text-7xl`}>Accompagnements</h2>
            </div>
            <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
              {demo.offres.map((o) => (
                <article
                  key={o.titre}
                  className={`flex flex-col rounded-[2rem] p-8 sm:p-10 ${o.miseEnAvant ? "bg-[var(--p)] text-[var(--sur-p)] lg:-my-4" : "bg-[var(--fond)]"}`}
                >
                  <h3 className={`${titre} text-4xl`}>{o.titre}</h3>
                  {o.sousTitre && <p className={`${accent} mt-2 text-lg opacity-80`}>{o.sousTitre}</p>}
                  <p className="mt-5 leading-relaxed opacity-80">{o.description}</p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-current/15 pt-6 text-sm">
                    {o.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" /> {p}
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

      {/* Le coach */}
      <section id="coach" className="mx-auto grid max-w-7xl scroll-mt-6 gap-14 px-5 py-24 lg:grid-cols-2 lg:items-center">
        <div className={`relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden ${arche} bg-[var(--p)]`}>
          {demo.apropos.photo && <Image src={demo.apropos.photo.src} alt="" fill sizes="(min-width: 1024px) 28rem, 100vw" className="object-cover object-top" />}
        </div>
        <div>
          <p className={`${accent} text-xl`}>{demo.surtitre?.split("·")[0]?.trim() ?? demo.metier}</p>
          <h2 className={`${titre} mt-3 text-6xl sm:text-7xl`}>{demo.apropos.titre}</h2>
          {demo.apropos.paragraphes.map((p) => (
            <p key={p} className="mt-5 text-lg leading-relaxed text-[var(--t)]/75">{p}</p>
          ))}
          {demo.parcours?.length ? (
            <ul className="mt-8 space-y-3">
              {demo.parcours.flatMap((p) => p.elements).map((e) => (
                <li key={e} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-[var(--t)]" /> {e}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {/* Si tu veux… + étapes */}
      {(demo.piliers?.length || demo.etapes?.length) && (
        <section className="bg-[var(--p)] text-[var(--sur-p)]">
          <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 lg:grid-cols-2">
            {demo.piliers?.length ? (
              <div>
                <p className={`${accent} text-xl opacity-80`}>Si tu veux…</p>
                <h2 className={`${titre} mt-3 text-5xl sm:text-6xl`}>Un entraînement fait pour toi</h2>
                <ul className="mt-10 space-y-6">
                  {demo.piliers.map((p) => (
                    <li key={p.titre}>
                      <h3 className={`${accent} text-2xl font-semibold`}>{p.titre}</h3>
                      <p className="mt-1 opacity-80">{p.texte}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {demo.etapes?.length ? (
              <div>
                <p className={`${accent} text-xl opacity-80`}>Comment ça se passe</p>
                <ol className="mt-6 border-l border-current/25">
                  {demo.etapes.map((e, i) => (
                    <li key={e.titre} className="relative pb-10 pl-10 last:pb-0">
                      <span className={`${titre} absolute top-0 -left-5 flex size-10 items-center justify-center rounded-full bg-[var(--sur-p)] text-xl text-[var(--p)]`}>
                        {i + 1}
                      </span>
                      <h3 className={`${titre} text-3xl`}>{e.titre}</h3>
                      <p className="mt-2 opacity-80">{e.texte}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </div>
        </section>
      )}

      {/* FAQ */}
      {demo.faq?.length ? (
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-6 px-5 py-24">
          <p className={`${accent} text-center text-xl`}>Avant de te lancer</p>
          <h2 className={`${titre} mt-3 text-center text-6xl`}>Questions fréquentes</h2>
          <div className="mt-12 space-y-3">
            {demo.faq.map((q) => (
              <details key={q.question} className="group rounded-3xl bg-[var(--creme)] px-7 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {q.question}
                  <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 leading-relaxed text-[var(--t)]/75">{q.reponse}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {/* Appel final */}
      <section id="contact" className="px-5 pb-10 text-center">
        <p className={`${accent} text-xl`}>{l.formulaireIntro ? "Prêt quand tu l'es" : demo.surtitre}</p>
        <h2 className={`${titre} mx-auto mt-3 max-w-4xl text-7xl sm:text-8xl`}>{l.formulaire ?? demo.appelAction}</h2>
        {l.formulaireIntro && <p className="mx-auto mt-5 max-w-lg text-lg text-[var(--t)]/75">{l.formulaireIntro}</p>}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {(demo.liens ?? []).map((lien, i) => (
            <LienExterne key={lien.url} href={lien.url} className={i === 0 ? pilulePleine : `${pilule} ring-1 ring-[var(--t)]/25`}>
              {lien.libelle} <ArrowUpRight aria-hidden="true" className="size-4" />
            </LienExterne>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-[var(--t)]/75">
          {contact.adresse && <li className="flex items-center gap-2"><MapPin aria-hidden="true" className="size-4" /> {contact.adresse}</li>}
          {contact.email && <li className="flex items-center gap-2"><Mail aria-hidden="true" className="size-4" /> {contact.email}</li>}
          {contact.instagram && <li className="flex items-center gap-2"><AtSign aria-hidden="true" className="size-4" /> {contact.instagram}</li>}
        </ul>
      </section>

      <footer className="overflow-hidden border-t border-[var(--t)]/10 pt-10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 text-sm text-[var(--t)]/60">
          <p>{demo.metier} · {demo.contact.adresse ?? demo.ville}</p>
          <p className={accent}>{demo.surtitre}</p>
        </div>
        <p aria-hidden="true" className={`${titre} mt-6 text-center text-[24vw] leading-[0.75] text-[var(--t)]/8 select-none`}>{motCle}</p>
      </footer>
    </div>
  );
}
