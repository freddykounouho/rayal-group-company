
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { SiteLayout, meta } from "@/components/site/SiteLayout";
import { news } from "@/lib/data";

export const Route = createFileRoute("/actualites/$slug")({
  loader: ({ params }) => {
    const a = news.find((n) => n.slug === params.slug);
    if (!a) throw notFound();
    return a;
  },

  head: ({ loaderData }) =>
    meta(
      loaderData?.title ?? "Actualité",
      loaderData?.excerpt ?? ""
    ),

  component: Article,
});

function Article() {
  const a = Route.useLoaderData();

  return (
    <SiteLayout>
      <article className="bg-white">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 md:pb-24 md:pt-14">
          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 rounded-full border border-[#13226E]/10 px-5 py-3 text-sm font-bold text-[#13226E] transition-all hover:border-[#E4A10A] hover:bg-[#E4A10A]/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Toutes les actualités
          </Link>

          <header className="mx-auto mt-12 max-w-4xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="rounded-full bg-[#E4A10A]/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0A1649]">
                {a.cat}
              </span>

              <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500">
                <CalendarDays className="h-4 w-4 text-[#E4A10A]" />
                {a.date}
              </span>
            </div>

            <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#E4A10A]" />

            <h1 className="mt-7 text-balance text-3xl font-bold leading-tight text-[#0A1649] md:text-5xl lg:text-6xl">
              {a.title}
            </h1>

            <p className="mt-7 text-lg leading-9 text-gray-600 md:text-xl">
              {a.excerpt}
            </p>
          </header>

          <div className="relative mt-12 overflow-hidden rounded-3xl shadow-xl">
            <img
              src={a.image}
              alt={a.title}
              className="aspect-[16/9] w-full object-cover md:aspect-[16/7]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1649]/30 to-transparent" />
          </div>

          <div className="mx-auto mt-14 max-w-3xl">
            <div className="mb-9 flex items-center gap-3 border-b border-[#13226E]/10 pb-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#E4A10A]/15 text-[#13226E]">
                <Newspaper className="h-5 w-5" />
              </span>

              <div>
                <p className="font-bold text-[#0A1649]">
                  Rayal Consulting Group
                </p>
                <p className="text-xs text-gray-500">
                  Actualités et informations du groupe
                </p>
              </div>
            </div>

            <div className="space-y-7 text-base leading-9 text-gray-600 md:text-lg">
              <p>
                Cette actualité illustre l'engagement de Rayal Consulting
                Group à développer des collaborations solides et des
                solutions adaptées aux besoins de ses partenaires et de ses
                clients.
              </p>

              <p>
                Nos équipes mobilisent les expertises des différents pôles
                du groupe pour assurer un accompagnement cohérent, de la
                réflexion initiale jusqu'à la mise en œuvre opérationnelle.
              </p>

              <p>
                Pour en savoir plus sur ce sujet ou échanger avec nos
                équipes, vous pouvez nous contacter directement via la
                page dédiée.
              </p>
            </div>

            <div className="mt-12 rounded-3xl bg-[#0A1649] p-8 text-white md:p-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
                Restons en contact
              </span>

              <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                Vous souhaitez en savoir davantage ?
              </h2>

              <p className="mt-4 leading-7 text-white/75">
                Notre équipe est disponible pour répondre à vos questions
                et échanger avec vous sur vos projets.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#E4A10A] px-6 py-3.5 text-sm font-bold text-[#0A1649] transition-colors hover:bg-white"
              >
                Nous contacter
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
