
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Newspaper } from "lucide-react";
import {
  SiteLayout,
  PageHero,
  Section,
  meta,
} from "@/components/site/SiteLayout";
import { news } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/actualites/")({
  head: () =>
    meta(
      "Actualités",
      "Les dernières actualités de Rayal Consulting Group."
    ),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Actualités"
        title="Les nouvelles du groupe"
        intro="Projets, partenariats, événements : suivez les temps forts de Rayal Consulting Group."
        image={images.office}
        imageAlt="Bureaux du groupe Rayal"
      />

      <Section className="py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
            La vie du groupe
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#0A1649] md:text-4xl">
            Actualités et temps forts
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Retrouvez les dernières informations sur nos activités,
            nos initiatives, nos collaborations et nos engagements.
          </p>
        </div>

        <div className="mb-8 flex items-center gap-3 border-b border-[#13226E]/10 pb-5">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#E4A10A]/15 text-[#13226E]">
            <Newspaper className="h-5 w-5" />
          </span>

          <div>
            <p className="font-bold text-[#0A1649]">
              Nos publications
            </p>
            <p className="text-sm text-gray-500">
              {news.length} article{news.length > 1 ? "s" : ""}
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {news.map((n, i) => (
            <Link
              key={n.slug}
              to="/actualites/$slug"
              params={{ slug: n.slug }}
              className={`group grid overflow-hidden rounded-3xl border border-[#13226E]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E4A10A]/60 hover:shadow-xl md:grid-cols-2 ${
                i % 2 ? "md:[&>img]:order-2" : ""
              }`}
            >
              <div className="relative min-h-[250px] overflow-hidden">
                <img
                  src={n.image}
                  alt={n.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1649]/55 via-transparent to-transparent" />

                <span className="absolute bottom-5 left-5 rounded-full bg-[#E4A10A] px-4 py-2 text-xs font-bold text-[#0A1649]">
                  {n.cat}
                </span>
              </div>

              <div className="flex flex-col justify-center p-7 md:p-10">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#13226E]">
                    {n.date}
                  </p>

                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E4A10A]/15 text-[#13226E] transition-all group-hover:rotate-45 group-hover:bg-[#E4A10A]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-5 h-1 w-12 rounded-full bg-[#E4A10A] transition-all group-hover:w-20" />

                <h2 className="mt-5 text-2xl font-bold leading-tight text-[#0A1649] transition-colors group-hover:text-[#13226E] md:text-3xl">
                  {n.title}
                </h2>

                <p className="mt-5 leading-7 text-gray-600">
                  {n.excerpt}
                </p>

                <p className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#13226E]">
                  Lire l'article
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          ))}
        </div>

        {news.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[#13226E]/20 p-12 text-center">
            <Newspaper className="mx-auto h-10 w-10 text-[#E4A10A]" />
            <h3 className="mt-4 text-xl font-bold text-[#0A1649]">
              Aucune actualité pour le moment
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Les prochaines publications seront disponibles ici.
            </p>
          </div>
        )}
      </Section>
    </SiteLayout>
  );
}
