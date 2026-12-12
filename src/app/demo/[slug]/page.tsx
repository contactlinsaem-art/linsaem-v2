import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { imageGenerale } from "@/lib/seo";
import { demos, estVisible, getDemo } from "@/content/demos";
import { SiteDemo } from "@/components/demos/SiteDemo";
import { SiteDemoSauge } from "@/components/demos/SiteDemoSauge";
import { SiteDemoPaysage } from "@/components/demos/SiteDemoPaysage";
import { SiteDemoModerne } from "@/components/demos/SiteDemoModerne";
import { SiteDemoPerformance } from "@/components/demos/SiteDemoPerformance";
import { SiteDemoEditorial } from "@/components/demos/SiteDemoEditorial";
import { BandeauDemo } from "@/components/demos/CommandeDemo";

/**
 * Maquette personnalisée d'un prospect (src/content/demos.ts).
 * Page privée : non indexée (noindex), absente du sitemap, liée nulle part. Elle reste autorisée dans robots.txt
 * pour que les moteurs lisent le noindex et que l'aperçu du lien s'affiche dans les messageries.
 */
export const dynamicParams = false;
// Revérifie la date d'expiration au moins une fois par heure.
export const revalidate = 3600;

export function generateStaticParams() {
  return demos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/demo/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) return {};
  return {
    title: { absolute: `${demo.nom} — aperçu de votre futur site` },
    description: `Maquette du site internet de ${demo.nom}, ${demo.metier.toLowerCase()} à ${demo.ville}, préparée par LINSAEM.`,
    robots: { index: false, follow: false, nocache: true },
    // Aperçu du lien quand il est envoyé en message privé (Instagram, WhatsApp, SMS…)
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: "LINSAEM",
      title: `${demo.nom} — aperçu de votre futur site`,
      description: "Une maquette de site internet préparée pour vous par LINSAEM.",
      images: [imageGenerale],
    },
  };
}

export default async function DemoPage({ params }: PageProps<"/demo/[slug]">) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo || !estVisible(demo)) notFound();
  return (
    <>
      <BandeauDemo demo={demo} />
      <main id="contenu">
        {demo.gabarit === "sauge" ? (
          <SiteDemoSauge demo={demo} />
        ) : demo.gabarit === "paysage" ? (
          <SiteDemoPaysage demo={demo} />
        ) : demo.gabarit === "moderne" ? (
          <SiteDemoModerne demo={demo} />
        ) : demo.gabarit === "performance" ? (
          <SiteDemoPerformance demo={demo} />
        ) : demo.gabarit === "editorial" ? (
          <SiteDemoEditorial demo={demo} />
        ) : (
          <SiteDemo demo={demo} />
        )}
      </main>
    </>
  );
}
