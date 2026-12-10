import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { projects } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/realisations")({
  head: () => meta("Réalisations", "Projets et références de Rayal Group Company."),
  component: () => (
    <SiteLayout>
      <PageHero eyebrow="Réalisations" title="Des projets qui parlent d'eux-mêmes" intro="Un aperçu de nos interventions et références au service des entreprises, institutions et territoires." image={images.architecture} imageAlt="Immeubles contemporains vus depuis le sol" />
      <Section className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="group overflow-hidden rounded-[1.75rem] border bg-card shadow-card">
            <div className="relative overflow-hidden"><img src={p.image} alt={p.title} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute right-4 top-4 rounded-full bg-card/95 px-3 py-1.5 text-xs font-bold text-primary shadow-card">{p.year}</span></div>
            <div className="p-6"><p className="text-xs font-bold uppercase tracking-wider text-primary">{p.pole}</p><h2 className="mt-3 text-2xl leading-snug">{p.title}</h2><p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4" />{p.place}</p></div>
          </article>
        ))}
      </Section>
    </SiteLayout>
  ),
});
