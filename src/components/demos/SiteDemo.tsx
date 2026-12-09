import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Cormorant_Garamond, Fraunces, Space_Grotesk } from "next/font/google";
import { ArrowRight, AtSign, Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { DemoForm } from "@/components/modeles/shared/DemoForm";
import type { Ambiance, DemoClient } from "@/content/demos";

// Une seule des trois sera utilisée par page : pas de préchargement.
const elegant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--demo-elegant", preload: false });
const moderne = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--demo-moderne", preload: false });
const chaleureux = Fraunces({ subsets: ["latin"], weight: ["600"], variable: "--demo-chaleureux", preload: false });

const ambiances: Record<Ambiance, { variable: string; titre: string; arrondi: string }> = {
  elegant: { variable: elegant.variable, titre: "[font-family:var(--demo-elegant)] font-medium", arrondi: "rounded-none" },
  moderne: { variable: moderne.variable, titre: "[font-family:var(--demo-moderne)] font-bold tracking-tight", arrondi: "rounded-lg" },
  chaleureux: { variable: chaleureux.variable, titre: "[font-family:var(--demo-chaleureux)] font-semibold", arrondi: "rounded-3xl" },
};

const bouton = "inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold transition-opacity hover:opacity-90";

/**
 * Site vitrine d'une page, aux couleurs du prospect.
 * Les liens restent internes à la maquette (ancres) : aucun appel ni email n'est déclenché vers le prospect.
 */
export function SiteDemo({ demo }: { demo: DemoClient }) {
  const a = ambiances[demo.ambiance];
  const fond = demo.couleurs.fond ?? "#fafaf9";
  const style = {
    "--p": demo.couleurs.principale,
    "--sur-p": demo.couleurs.surPrincipale ?? "#ffffff",
    "--fond": fond,
    "--doux": `color-mix(in srgb, ${demo.couleurs.principale} 9%, ${fond})`,
  } as CSSProperties;
  const titre = a.titre;
  const btnPrincipal = `${bouton} ${a.arrondi} bg-[var(--p)] text-[var(--sur-p)]`;
  const { contact } = demo;

  return (
    <div className={`${a.variable} bg-[var(--fond)] text-stone-800`} style={style}>
      {/* En-tête du site du prospect */}
      <header className="sticky top-0 z-30 border-b border-stone-900/5 bg-[var(--fond)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a href="#accueil" className="leading-tight">
            <span className={`block text-xl text-stone-900 sm:text-2xl ${titre}`}>{demo.nom}</span>
            <span className="block text-xs uppercase tracking-[0.18em] text-[var(--p)]">{demo.metier}</span>
          </a>
          <nav aria-label="Navigation du site" className="hidden items-center gap-7 text-sm md:flex">
            <a href="#services" className="hover:text-[var(--p)]">Services</a>
            <a href="#apropos" className="hover:text-[var(--p)]">À propos</a>
            {demo.galerie?.length ? <a href="#galerie" className="hover:text-[var(--p)]">Galerie</a> : null}
            <a href="#contact" className={`${btnPrincipal} px-5 py-2 text-sm`}>{demo.appelAction}</a>
          </nav>
        </div>
      </header>

      {/* Haut de page */}
      <section id="accueil" className="relative isolate overflow-hidden">
        {demo.photoPrincipale ? (
          <>
            <Image src={demo.photoPrincipale.src} alt={demo.photoPrincipale.alt} fill priority sizes="100vw" quality={75} className="-z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-stone-950/55" />
          </>
        ) : (
          <div
            className="absolute inset-0 -z-10"
            style={{ background: "radial-gradient(ellipse at 80% 0%, color-mix(in srgb, var(--p) 22%, transparent), transparent 60%), var(--doux)" }}
          />
        )}
        <div className={`mx-auto max-w-6xl px-5 py-24 sm:py-32 ${demo.photoPrincipale ? "text-white" : ""}`}>
          <p className={`text-sm uppercase tracking-[0.2em] ${demo.photoPrincipale ? "text-white/80" : "text-[var(--p)]"}`}>
            {demo.metier} · {demo.ville}
          </p>
          <h1 className={`mt-5 max-w-3xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl ${titre} ${demo.photoPrincipale ? "" : "text-stone-900"}`}>
            {demo.accroche}
          </h1>
          <p className={`mt-6 max-w-xl text-lg ${demo.photoPrincipale ? "text-white/85" : "text-stone-600"}`}>{demo.introduction}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className={btnPrincipal}>
              {demo.appelAction} <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href="#services"
              className={`${bouton} ${a.arrondi} border ${demo.photoPrincipale ? "border-white/50 text-white" : "border-stone-300 text-stone-900"}`}
            >
              Découvrir nos services
            </a>
          </div>
        </div>
      </section>

      {demo.atouts?.length ? (
        <div className="border-y border-stone-900/5 bg-white/60">
          <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-3 px-5 py-5 text-sm font-medium">
            {demo.atouts.map((atout) => (
              <li key={atout} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-[var(--p)]" /> {atout}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:py-28">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--p)]">Services</p>
        <h2 className={`mt-3 text-4xl text-stone-900 sm:text-5xl ${titre}`}>Ce que je vous propose</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {demo.services.map((s) => (
            <article key={s.titre} className={`${a.arrondi} border border-stone-900/5 bg-white p-7 shadow-sm`}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className={`text-2xl text-stone-900 ${titre}`}>{s.titre}</h3>
                {s.prix && <span className="shrink-0 text-sm font-semibold text-[var(--p)]">{s.prix}</span>}
              </div>
              <p className="mt-3 text-stone-600">{s.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* À propos */}
      <section id="apropos" className="scroll-mt-24 bg-[var(--doux)]">
        <div className={`mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:py-28 ${demo.apropos.photo ? "lg:grid-cols-2" : ""}`}>
          {demo.apropos.photo && (
            <div className={`relative aspect-[4/5] overflow-hidden ${a.arrondi}`}>
              <Image src={demo.apropos.photo.src} alt={demo.apropos.photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          )}
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--p)]">À propos</p>
            <h2 className={`mt-3 text-4xl text-stone-900 sm:text-5xl ${titre}`}>{demo.apropos.titre}</h2>
            <div className="mt-6 space-y-4 text-lg text-stone-700">
              {demo.apropos.paragraphes.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galerie */}
      {demo.galerie?.length ? (
        <section id="galerie" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:py-28">
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--p)]">Galerie</p>
          <h2 className={`mt-3 text-4xl text-stone-900 sm:text-5xl ${titre}`}>En images</h2>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">
            {demo.galerie.map((photo) => (
              <div key={photo.src} className={`relative aspect-square overflow-hidden ${a.arrondi}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-500 hover:scale-105" />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 bg-stone-950 text-stone-100">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[color-mix(in_srgb,var(--p)_55%,white)]">Contact</p>
            <h2 className={`mt-3 text-4xl text-white sm:text-5xl ${titre}`}>{demo.appelAction}</h2>
            <ul className="mt-8 space-y-4 text-stone-300">
              {contact.telephone && <Ligne icone={<Phone className="size-5" />}>{contact.telephone}</Ligne>}
              {contact.email && <Ligne icone={<Mail className="size-5" />}>{contact.email}</Ligne>}
              {contact.adresse && <Ligne icone={<MapPin className="size-5" />}>{contact.adresse}</Ligne>}
              {contact.instagram && <Ligne icone={<AtSign className="size-5" />}>@{contact.instagram}</Ligne>}
              {contact.horaires?.length ? (
                <Ligne icone={<Clock className="size-5" />}>
                  {contact.horaires.map((h) => (
                    <span key={h} className="block">{h}</span>
                  ))}
                </Ligne>
              ) : null}
            </ul>
          </div>
          <div className={`${a.arrondi} bg-white p-7 text-stone-800`}>
            <DemoForm
              submitLabel="Envoyer ma demande"
              submitClassName={`${btnPrincipal} opacity-80`}
              noteClassName="text-stone-500"
            >
              <Champ id="demo-nom" label="Nom" />
              <Champ id="demo-email" label="Email" type="email" />
              <div>
                <label htmlFor="demo-message" className="mb-1.5 block text-sm font-medium">Message</label>
                <textarea id="demo-message" rows={4} className="w-full rounded-md border border-stone-300 px-3 py-2" />
              </div>
            </DemoForm>
          </div>
        </div>
      </section>

      <footer className="bg-stone-950 text-stone-500">
        <div className="mx-auto max-w-6xl border-t border-white/10 px-5 py-6 text-sm">
          © {new Date().getFullYear()} {demo.nom} · {demo.metier} à {demo.ville}
        </div>
      </footer>
    </div>
  );
}

function Ligne({ icone, children }: { icone: ReactNode; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-[color-mix(in_srgb,var(--p)_55%,white)]">{icone}</span>
      <span>{children}</span>
    </li>
  );
}

function Champ({ id, label, type = "text" }: { id: string; label: string; type?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} type={type} className="w-full rounded-md border border-stone-300 px-3 py-2" />
    </div>
  );
}
