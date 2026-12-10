import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Target, Network, ShieldCheck, Award, Users, Leaf } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { images } from "@/lib/images";

export const Route = createFileRoute("/a-propos")({
  head: () => meta("À propos", "Vision, mission, valeurs et direction de Rayal Group Company."),
  component: () => (
    <SiteLayout>
      <PageHero eyebrow="À propos du groupe" title="Bâtir des projets utiles pour l'Afrique de l'Ouest" intro="Un groupe multisectoriel fondé sur l'expertise, la mutualisation et des partenariats de confiance."
       image={images.office} imageAlt="Bureaux modernes et lumineux" />
      <Section className="grid items-center gap-12 md:grid-cols-2">
        <div className="relative"><img src={images.partnership} alt="Poignée de main entre deux partenaires" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" /><div className="absolute -bottom-5 right-5 rounded-2xl bg-card px-6 py-4 shadow-card"><p className="font-display text-2xl text-primary">Ensemble</p><p className="text-xs text-muted-foreground">pour aller plus loin</p></div></div>
        <div><p className="eyebrow">Notre raison d'être</p><h2 className="mt-4 text-4xl font-medium md:text-5xl">Relier les compétences pour créer de la valeur</h2><p className="mt-6 leading-8 text-muted-foreground">Rayal Group Company réunit des expertises complémentaires pour accompagner les projets de développement avec une approche intégrée, pragmatique et proche du terrain.</p><p className="mt-4 leading-8 text-muted-foreground">Notre organisation favorise la collaboration entre pôles et la mobilisation de partenaires qualifiés, notamment pour les activités réglementées.</p></div>
      </Section>
      <section className="bg-secondary/55"><Section className="grid gap-6 md:grid-cols-3">
        {[[Eye, "Vision", "Devenir un acteur de référence du développement économique dans la sous-région."], [Target, "Mission", "Accompagner nos clients de la conception à la réalisation, avec des solutions intégrées."], [Network, "Positionnement", "Mutualiser nos fonctions support et nous appuyer sur un réseau de partenaires qualifiés."]].map(([Icon, t, d]) => {
          const I = Icon as typeof Eye;
          return <div key={t as string} className="rounded-3xl border border-primary/10 bg-card p-8 shadow-card"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary"><I className="h-6 w-6" /></span><h2 className="mt-6 text-3xl">{t as string}</h2><p className="mt-4 leading-7 text-muted-foreground">{d as string}</p></div>;
        })}
      </Section></section>
      <Section>
        <div className="max-w-2xl"><p className="eyebrow">Nos valeurs</p><h2 className="mt-4 text-4xl font-medium md:text-5xl">Des principes qui guident chaque collaboration</h2></div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[[ShieldCheck, "Intégrité", "Agir avec transparence et respecter nos engagements."], [Award, "Excellence", "Viser la qualité dans chaque étude et chaque réalisation."], [Users, "Proximité", "Écouter, comprendre et construire avec nos clients."], [Leaf, "Responsabilité", "Privilégier des solutions utiles et durables."]].map(([Icon, v, d]) => {
            const I = Icon as typeof Eye;
            return <div key={v as string} className="rounded-3xl border bg-card p-6"><I className="h-6 w-6 text-primary" /><h3 className="mt-5 text-2xl">{v as string}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{d as string}</p></div>;
          })}
        </div>
      </Section>
      <section className="bg-muted/70"><Section>
        <p className="eyebrow">Direction</p><h2 className="mt-4 text-4xl font-medium md:text-5xl">Une équipe à votre écoute</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[["Directeur Général", images.heroTeam], ["Directeur Administratif & Financier", images.strategy], ["Responsable Développement", images.engineering]].map(([r, img]) => (
            <div key={r} className="overflow-hidden rounded-3xl bg-card shadow-card"><img src={img} alt={r} className="aspect-[4/3] w-full object-cover" /><div className="p-6"><h3 className="text-xl">Nom à confirmer</h3><p className="mt-2 text-sm text-muted-foreground">{r}</p></div></div>
          ))}
        </div>
        <Link to="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">Rencontrer notre équipe <ArrowRight className="h-4 w-4" /></Link>
      </Section></section>
    </SiteLayout>
  ),
});
