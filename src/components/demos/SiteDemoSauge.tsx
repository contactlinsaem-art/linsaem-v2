import Image from "next/image";
import type { CSSProperties } from "react";
import { Cormorant } from "next/font/google";
import { ArrowRight, Leaf, Mail, MapPin, Phone } from "lucide-react";
import { DemoForm } from "@/components/modeles/shared/DemoForm";
import { FilterGrid } from "@/components/modeles/shared/FilterGrid";
import { Counter } from "@/components/modeles/shared/Counter";
import type { DemoClient } from "@/content/demos";

const display = Cormorant({ subsets: ["latin"], weight: "500", style: ["normal", "italic"], variable: "--sauge-demo" });
const serif = "[font-family:var(--sauge-demo)]";

const champ =
  "w-full border-0 border-b border-[var(--t)]/40 bg-transparent px-0 py-3 text-base placeholder:text-[var(--t)]/50 focus:border-[var(--p)] focus:ring-0 focus:outline-none";
const boutonSombre =
  "inline-flex items-center gap-3 bg-[var(--t)] px-8 py-4 text-sm tracking-[0.15em] text-[var(--fond)] uppercase transition-colors hover:bg-[var(--p)]";

/**
 * Maquette reprenant la mise en page du modèle Maison Sauge, aux couleurs et avec les contenus du prospect.
 * Sans photo, les emplacements d'images deviennent des aplats dans la couleur principale.
 */
export function SiteDemoSauge({ demo }: { demo: DemoClient }) {
  const fond = demo.couleurs.fond ?? "#f4efe6";
  const texte = demo.couleurs.texte ?? "#2a2620";
  const style = {
    "--p": demo.couleurs.principale,
    "--sur-p": demo.couleurs.surPrincipale ?? fond,
    "--fond": fond,
    "--t": texte,
    "--doux": `color-mix(in srgb, ${texte} 7%, ${fond})`,
  } as CSSProperties;
  const { contact } = demo;
  const categories = demo.categoriesServices ?? [];
  const realisations = demo.realisations ?? [];
  const l = demo.libelles ?? {};
  const titreServices = l.services ?? "Nos prestations";
  const titreRealisations = l.realisations ?? "Réalisations";
  const libelleApropos = l.apropos ?? "L'entreprise";

  return (
    <div className={`${display.variable} bg-[var(--fond)] text-[var(--t)]`} style={style}>
      <header className="border-b border-[var(--t)]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
          <a href="#accueil" className="leading-tight">
            <span className={`${serif} block text-2xl font-medium tracking-wide`}>{demo.nom}</span>
            <span className="block text-[0.65rem] tracking-[0.3em] text-[var(--p)] uppercase">{demo.metier}</span>
          </a>
          <nav aria-label={`Menu ${demo.nom}`} className="hidden gap-8 text-sm tracking-[0.15em] uppercase md:flex">
            <a href="#prestations" className="hover:text-[var(--p)]">{titreServices.replace(/^Nos /, "")}</a>
            {realisations.length > 0 && <a href="#realisations" className="hover:text-[var(--p)]">{titreRealisations}</a>}
            <a href="#apropos" className="hover:text-[var(--p)]">{libelleApropos}</a>
            <a href="#contact" className="hover:text-[var(--p)]">Contact</a>
          </nav>
          <a href="#contact" className="text-sm underline underline-offset-4 md:hidden">Contact</a>
        </div>
      </header>

      {/* Hero éditorial */}
      <section id="accueil" className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-14 pb-20 lg:grid-cols-[1.05fr_1fr] lg:pt-20 lg:pb-28">
        <div>
          <p className="fade-up text-xs tracking-[0.3em] text-[var(--p)] uppercase">{demo.surtitre ?? `${demo.metier} · ${demo.ville}`}</p>
          <h1 className={`fade-up ${serif} mt-6 text-6xl leading-[0.95] font-medium [animation-delay:100ms] sm:text-7xl lg:text-8xl`}>
            {demo.accroche}
            {demo.accrocheEmphase && (
              <>
                {" "}
                <em className="text-[var(--p)]">{demo.accrocheEmphase}</em>
              </>
            )}
          </h1>
          <p className="fade-up mt-8 max-w-md text-lg leading-relaxed opacity-85 [animation-delay:200ms]">{demo.introduction}</p>
          <div className="fade-up mt-10 flex flex-wrap items-center gap-6 [animation-delay:300ms]">
            <a href="#contact" className={boutonSombre}>
              {demo.appelAction} <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a href="#prestations" className="text-sm tracking-[0.15em] uppercase underline underline-offset-8">
              {titreServices}
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-[var(--p)]">
            {demo.photoPrincipale ? (
              <Image
                src={demo.photoPrincipale.src}
                alt={demo.photoPrincipale.alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="slow-zoom object-cover"
              />
            ) : (
              <Aplat nom={demo.nom} />
            )}
          </div>
          {demo.photoSecondaire && (
            <div className="absolute -bottom-10 -left-6 hidden aspect-square w-44 overflow-hidden border-8 border-[var(--fond)] sm:block lg:-left-16 lg:w-56">
              <Image src={demo.photoSecondaire.src} alt="" fill sizes="224px" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      {demo.atouts?.length ? (
        <div aria-hidden="true" className="overflow-hidden border-y border-[var(--t)]/10 py-4">
          <div className="marquee">
            {[0, 1].map((i) => (
              <span key={i} className={`${serif} px-6 text-2xl whitespace-nowrap italic`}>
                {demo.atouts!.join(" · ")} ·&nbsp;
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {/* Prestations */}
      <section id="prestations" className="mx-auto max-w-7xl scroll-mt-6 px-6 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${serif} text-5xl font-medium sm:text-6xl`}>{titreServices}</h2>
          <p className="max-w-sm opacity-80">
            {l.servicesIntro ?? (demo.contact.adresse ? `Interventions ${demo.contact.adresse}.` : demo.ville)}
          </p>
        </div>
        {categories.length > 0 ? (
          <FilterGrid
            label="Filtrer les prestations"
            all="tout"
            categories={[{ value: "tout", label: "Tout" }, ...categories.map((c) => ({ value: c.valeur, label: c.libelle }))]}
            listClassName="mb-10 flex flex-wrap gap-2"
            buttonClasses={{
              base: "rounded-full border px-5 py-2 text-sm transition-colors",
              on: "border-[var(--t)] bg-[var(--t)] text-[var(--fond)]",
              off: "border-[var(--t)]/30 hover:border-[var(--t)]",
            }}
            gridClassName="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
            items={demo.services.map((s, i) => ({ key: s.titre, category: s.categorie ?? "", node: <Prestation service={s} index={i} /> }))}
          />
        ) : (
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {demo.services.map((s, i) => (
              <Prestation key={s.titre} service={s} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* L'entreprise */}
      <section id="apropos" className="scroll-mt-6 bg-[var(--p)] text-[var(--sur-p)]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="relative min-h-[26rem] bg-[color-mix(in_srgb,var(--p)_80%,black)]">
            {demo.apropos.photo ? (
              <Image src={demo.apropos.photo.src} alt={demo.apropos.photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            ) : (
              <Aplat nom={demo.nom} />
            )}
          </div>
          <div className="px-6 py-20 sm:px-14 lg:py-28">
            <p className="text-xs tracking-[0.3em] uppercase">{libelleApropos}</p>
            <h2 className={`${serif} mt-6 text-5xl leading-tight font-medium`}>{demo.apropos.titre}</h2>
            {demo.apropos.paragraphes.map((p) => (
              <p key={p} className="mt-6 text-lg leading-relaxed">{p}</p>
            ))}
            {demo.chiffres?.length ? (
              <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-current/30 pt-10">
                {demo.chiffres.map((c) => (
                  <div key={c.libelle} className="flex flex-col">
                    <dt className="text-sm">{c.libelle}</dt>
                    <dd className={`${serif} order-first text-6xl`}>
                      <Counter value={c.valeur} suffix={c.suffixe} />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>
      </section>

      {/* Réalisations */}
      {realisations.length > 0 && (
        <section id="realisations" className="mx-auto max-w-7xl scroll-mt-6 px-6 py-24">
          <h2 className={`${serif} text-5xl font-medium sm:text-6xl`}>{titreRealisations}</h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {realisations.map((r) => (
              <article key={r.titre} className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--doux)]">
                  {r.photo ? (
                    <Image
                      src={r.photo.src}
                      alt={r.photo.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <Leaf aria-hidden="true" className="absolute inset-0 m-auto size-14 text-[var(--p)]/40" strokeWidth={1} />
                  )}
                </div>
                {r.lieu && <p className="mt-5 text-xs tracking-[0.3em] text-[var(--p)] uppercase">{r.lieu}</p>}
                <h3 className={`${serif} mt-2 text-3xl font-medium`}>{r.titre}</h3>
                <p className="mt-3 max-w-lg leading-relaxed opacity-80">{r.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      <section id="contact" className="border-t border-[var(--t)]/10">
        <div className="mx-auto grid max-w-7xl scroll-mt-6 gap-16 px-6 py-24 lg:grid-cols-2">
          <div>
            <h2 className={`${serif} text-5xl font-medium`}>{demo.appelAction}</h2>
            <ul className="mt-8 space-y-4 text-lg">
              {contact.adresse && (
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-1 shrink-0 text-[var(--p)]" size={20} /> {contact.adresse}
                </li>
              )}
              {contact.telephone && (
                <li className="flex items-start gap-3">
                  <Phone aria-hidden="true" className="mt-1 shrink-0 text-[var(--p)]" size={20} /> {contact.telephone}
                </li>
              )}
              {contact.email && (
                <li className="flex items-start gap-3">
                  <Mail aria-hidden="true" className="mt-1 shrink-0 text-[var(--p)]" size={20} /> {contact.email}
                </li>
              )}
              {contact.instagram && (
                <li className="flex items-start gap-3">
                  <span aria-hidden="true" className="w-5 shrink-0 text-center text-[var(--p)]">@</span> {contact.instagram}
                </li>
              )}
            </ul>
            {contact.horaires?.length ? (
              <table className="mt-8 w-full max-w-sm text-left">
                <caption className="sr-only">Horaires</caption>
                <tbody>
                  {contact.horaires.map((h) => (
                    <tr key={h} className="border-b border-[var(--t)]/15">
                      <td className="py-3">{h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : null}
          </div>
          <div className="bg-[var(--doux)] p-8 sm:p-12">
            <h3 className={`${serif} text-3xl font-medium`}>{l.formulaire ?? "Votre projet"}</h3>
            <p className="mt-3 opacity-80">{l.formulaireIntro ?? "Décrivez votre besoin, nous revenons vers vous rapidement."}</p>
            <div className="mt-8">
              <DemoForm submitLabel="Envoyer ma demande" submitClassName={`${boutonSombre} justify-center`} noteClassName="opacity-70">
                <div>
                  <label htmlFor="sauge-demo-nom" className="text-sm">Nom</label>
                  <input id="sauge-demo-nom" type="text" autoComplete="name" className={champ} />
                </div>
                <div>
                  <label htmlFor="sauge-demo-tel" className="text-sm">Téléphone</label>
                  <input id="sauge-demo-tel" type="tel" autoComplete="tel" className={champ} />
                </div>
                <div>
                  <label htmlFor="sauge-demo-projet" className="text-sm">{l.message ?? "Votre projet"}</label>
                  <textarea id="sauge-demo-projet" rows={3} className={champ} />
                </div>
              </DemoForm>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--t)]/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm opacity-80">
          <p className={`${serif} text-xl`}>{demo.nom}</p>
          <p>
            {demo.metier} · {demo.ville}
          </p>
        </div>
      </footer>
    </div>
  );
}

function Prestation({ service, index }: { service: DemoClient["services"][number]; index: number }) {
  return (
    <article className="group">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--doux)]">
        {service.photo ? (
          <Image
            src={service.photo.src}
            alt={service.photo.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <span className={`${serif} absolute bottom-4 left-6 text-7xl text-[var(--p)]/30 italic`}>{String(index + 1).padStart(2, "0")}</span>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className={`${serif} text-2xl font-medium`}>{service.titre}</h3>
        {service.prix && <p className="shrink-0 text-sm">{service.prix}</p>}
      </div>
      <p className="mt-1 leading-relaxed opacity-80">{service.description}</p>
    </article>
  );
}

/** Emplacement d'image sans photo : aplat avec le nom en filigrane. */
function Aplat({ nom }: { nom: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-[var(--sur-p)]">
      <Leaf className="size-12 opacity-60" strokeWidth={1} />
      <span className={`${serif} px-6 text-center text-4xl italic opacity-80`}>{nom}</span>
    </div>
  );
}
