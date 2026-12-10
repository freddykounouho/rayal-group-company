import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { poles, services } from "@/lib/data";

export const Route = createFileRoute("/poles/$slug")({
  loader: ({ params }) => {
    const pole = poles.find((p) => p.slug === params.slug);
    if (!pole) throw notFound();
    return pole;
  },
  head: ({ loaderData }) => meta(loaderData?.name ?? "Pôle", loaderData?.description ?? "Pôle d'activité"),
  component: PolePage,
});

function PolePage() {
  const p = Route.useLoaderData();
  const svc = services.filter((s) => s.pole === p.name);
  return (
    <SiteLayout>
      <PageHero eyebrow={`Pôle 0${p.n}`} title={p.name} intro={p.description} image={p.image} imageAlt={p.name} />
      <Section className="grid gap-12 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="eyebrow">Nos expertises</p><h2 className="mt-4 text-4xl font-medium">Domaines rattachés</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {p.domains.map((d, i) => (
              <div key={d} className="rounded-3xl border bg-card p-6 shadow-card"><span className="font-display text-3xl text-primary/45">0{i + 1}</span><h3 className="mt-4 text-xl">{d}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">Une expertise mobilisable selon les besoins spécifiques de votre projet.</p></div>
            ))}
          </div>
          {svc.length > 0 && <><h2 className="mt-14 text-3xl">Services associés</h2><div className="mt-6 space-y-4">{svc.map((s) => <Link to="/services" key={s.title} className="flex gap-4 rounded-3xl border bg-card p-5 transition-colors hover:bg-secondary/50"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" /><div><p className="font-bold">{s.title}</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{s.desc}</p></div></Link>)}</div></>}
        </div>
        <aside className="h-fit rounded-3xl bg-secondary/70 p-7 lg:sticky lg:top-28">
          <p className="eyebrow">Autres pôles</p>
          <ul className="mt-5 divide-y divide-primary/10">{poles.filter((x) => x.slug !== p.slug).map((x) => <li key={x.slug}><Link to="/poles/$slug" params={{ slug: x.slug }} className="flex items-center justify-between py-3 text-sm font-semibold text-secondary-foreground hover:text-primary">{x.name}<ArrowRight className="h-4 w-4" /></Link></li>)}</ul>
          <Link to="/contact" className="mt-7 block rounded-full bg-primary py-3 text-center text-sm font-bold text-primary-foreground">Échanger sur votre projet</Link>
        </aside>
      </Section>
    </SiteLayout>
  );
}
