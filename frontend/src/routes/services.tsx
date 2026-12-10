import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { services } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/services")({
  head: () => meta("Services et offres", "Catalogue des services proposés par Rayal Group Company."),
  component: () => (
    <SiteLayout>
      <PageHero eyebrow="Services & solutions" title="Des réponses concrètes à vos enjeux" intro="Des prestations adaptées à vos besoins, aux capacités du groupe et aux réalités de chaque projet." image={images.office} imageAlt="Espace de travail professionnel lumineux" />
      <Section className="grid gap-6 md:grid-cols-2">
        {services.map((s, i) => (
          <article key={s.title} className="group grid overflow-hidden rounded-[1.75rem] border bg-card shadow-card sm:grid-cols-[170px_1fr]">
            <img src={s.image} alt={s.title} className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full" />
            <div className="flex flex-col p-6">
              <div className="flex items-center justify-between gap-3"><p className="eyebrow">{s.pole}</p><span className="font-display text-xl text-primary/35">0{i + 1}</span></div>
              <h2 className="mt-4 text-2xl font-medium">{s.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{s.desc}</p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-1 self-start text-sm font-bold text-primary">Demander des informations <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </article>
        ))}
      </Section>
      <Section className="pt-0">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-secondary/70 p-8 md:p-12"><div><p className="eyebrow">Besoin sur mesure</p><h2 className="mt-3 text-3xl md:text-4xl">Votre besoin ne figure pas dans la liste ?</h2><p className="mt-3 text-muted-foreground">Notre approche multisectorielle nous permet de construire une réponse adaptée.</p></div><Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground">Parlons-en <ArrowRight className="h-4 w-4" /></Link></div>
      </Section>
    </SiteLayout>
  ),
});
