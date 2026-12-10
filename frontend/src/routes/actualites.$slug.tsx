import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteLayout, meta } from "@/components/site/SiteLayout";
import { news } from "@/lib/data";

export const Route = createFileRoute("/actualites/$slug")({
  loader: ({ params }) => {
    const a = news.find((n) => n.slug === params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData }) => meta(loaderData?.title ?? "Actualité", loaderData?.excerpt ?? ""),
  component: Article,
});

function Article() {
  const a = Route.useLoaderData();
  return (
    <SiteLayout>
      <article className="mx-auto max-w-5xl px-5 py-14 md:py-20">
        <Link to="/actualites" className="inline-flex items-center gap-2 text-sm font-bold text-primary"><ArrowLeft className="h-4 w-4" /> Toutes les actualités</Link>
        <div className="mx-auto mt-10 max-w-3xl text-center"><p className="eyebrow">{a.cat} · {a.date}</p><h1 className="mt-5 text-balance text-4xl font-medium leading-tight md:text-6xl">{a.title}</h1><p className="mt-6 text-lg leading-8 text-muted-foreground">{a.excerpt}</p></div>
        <img src={a.image} alt={a.title} className="mt-12 aspect-[16/8] w-full rounded-[2rem] object-cover shadow-soft" />
        <div className="mx-auto mt-12 max-w-3xl space-y-6 text-lg leading-9 text-muted-foreground">
          <p>Cette actualité illustre l'engagement de Rayal Group Company à développer des collaborations solides et des solutions adaptées aux besoins de ses partenaires et de ses clients.</p>
          <p>Nos équipes mobilisent les expertises des différents pôles du groupe pour assurer un accompagnement cohérent, de la réflexion initiale jusqu'à la mise en œuvre opérationnelle.</p>
          <p>Pour en savoir plus sur ce sujet ou échanger avec nos équipes, vous pouvez nous contacter directement via la page dédiée.</p>
        </div>
      </article>
    </SiteLayout>
  );
}
