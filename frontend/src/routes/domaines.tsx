import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { domains, poles } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/domaines")({
  head: () => meta("Domaines d'activité", "Les vingt-deux domaines d'activité de Rayal Group Company."),
  component: Page,
});

function Page() {
  const [f, setF] = useState<string | null>(null);
  const list = f ? domains.filter((d) => d.pole.slug === f) : domains;
  return (
    <SiteLayout>
      <PageHero eyebrow="Domaines d'activité" title="Vingt-deux domaines d'expertise" intro="Une diversification maîtrisée, organisée autour de six pôles et appuyée par des compétences complémentaires." image={images.strategy} imageAlt="Équipe de conseil travaillant sur une étude" />
      <Section>
        <div className="flex flex-wrap gap-2 rounded-3xl bg-muted/70 p-3">
          <button onClick={() => setF(null)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${!f ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground hover:bg-card"}`}>Tous les domaines</button>
          {poles.map((p) => <button key={p.slug} onClick={() => setF(p.slug)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${f === p.slug ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground hover:bg-card"}`}>{p.name}</button>)}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => (
            <Link to="/poles/$slug" params={{ slug: d.pole.slug }} key={d.name} className="group rounded-3xl border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/30">
              <div className="flex items-center justify-between"><img src={d.pole.image} alt="" className="h-14 w-14 rounded-2xl object-cover" /><span className="font-display text-3xl text-primary/35">{String(d.n).padStart(2, "0")}</span></div>
              <h3 className="mt-6 text-2xl leading-snug">{d.name}</h3>
              <div className="mt-5 flex items-center justify-between gap-3 border-t pt-4"><p className="text-xs font-semibold text-muted-foreground">{d.pole.name}</p><ArrowUpRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" /></div>
            </Link>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
