import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { news } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/actualites/")({
  head: () => meta("Actualités", "Les dernières actualités de Rayal Group Company."),
  component: () => (
    <SiteLayout>
      <PageHero eyebrow="Actualités" title="Les nouvelles du groupe" intro="Projets, partenariats, événements : suivez les temps forts de Rayal Group Company." image={images.office} imageAlt="Bureaux du groupe Rayal" />
      <Section className="space-y-7">
        {news.map((n, i) => (
          <Link key={n.slug} to="/actualites/$slug" params={{ slug: n.slug }} className={`group grid overflow-hidden rounded-[1.75rem] border bg-card shadow-card md:grid-cols-[0.85fr_1.15fr] ${i % 2 ? "md:[&>img]:order-2" : ""}`}>
            <img src={n.image} alt={n.title} className="h-full min-h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="flex flex-col justify-center p-7 md:p-10"><div className="flex items-center justify-between"><p className="text-xs font-bold uppercase tracking-wider text-primary">{n.cat} · {n.date}</p><ArrowUpRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" /></div><h2 className="mt-4 text-3xl leading-tight md:text-4xl">{n.title}</h2><p className="mt-5 leading-7 text-muted-foreground">{n.excerpt}</p><p className="mt-6 text-sm font-bold text-primary">Lire l'article</p></div>
          </Link>
        ))}
      </Section>
    </SiteLayout>
  ),
});
