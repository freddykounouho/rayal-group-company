import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { poles } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/poles/")({
  head: () => meta("Nos pôles", "Les six pôles stratégiques de Rayal Group Company."),
  component: () => (
    <SiteLayout>
      <PageHero eyebrow="Nos pôles" title="Six pôles, une seule vision" intro="Des expertises complémentaires réunies pour donner à vos projets une réponse cohérente et concrète." image={images.infrastructure} imageAlt="Équipe d'ingénieurs sur un chantier" />
      <Section className="grid gap-7 md:grid-cols-2">
        {poles.map((p) => (
          <Link key={p.slug} to="/poles/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-[1.75rem] border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
            <div className="relative overflow-hidden"><img src={p.image} alt={p.name} className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute left-5 top-5 rounded-full bg-card/95 px-4 py-2 text-xs font-bold text-primary shadow-card">Pôle 0{p.n}</span></div>
            <div className="p-7 md:p-8">
              <div className="flex items-start justify-between gap-5"><div><p.icon className="h-7 w-7 text-primary" /><h2 className="mt-4 text-3xl font-medium">{p.name}</h2></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-primary transition-transform group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span></div>
              <p className="mt-4 leading-7 text-muted-foreground">{p.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">{p.domains.slice(0, 3).map((d) => <li key={d} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground">{d}</li>)}{p.domains.length > 3 && <li className="rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground">+{p.domains.length - 3}</li>}</ul>
            </div>
          </Link>
        ))}
      </Section>
    </SiteLayout>
  ),
});
