
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { poles } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/poles/")({
  head: () =>
    meta(
      "Nos pôles",
      "Découvrez les six pôles stratégiques de Rayal Consulting Group."
    ),

  component: () => (
    <SiteLayout>
      <PageHero
        eyebrow="Nos pôles d'expertise"
        title="Six pôles, une seule vision"
        intro="Des expertises complémentaires réunies pour accompagner vos projets, répondre à vos besoins et contribuer au développement de l'Afrique de l'Ouest."
        image={images.infrastructure}
        imageAlt="Équipe d'ingénieurs sur un chantier"
      />

      <Section className="py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
            Nos domaines d'intervention
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#0A1649] md:text-4xl">
            Des compétences au service de vos ambitions
          </h2>

          <p className="mt-5 leading-8 text-muted-foreground">
            Chaque pôle dispose de compétences spécifiques et travaille en
            synergie avec les autres pour proposer des solutions adaptées,
            durables et efficaces.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {poles.map((p) => (
            <Link
              key={p.slug}
              to="/poles/$slug"
              params={{ slug: p.slug }}
              className="group overflow-hidden rounded-3xl border border-[#13226E]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#E4A10A]/60 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1649]/75 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-[#0A1649]/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                  Pôle 0{p.n}
                </span>

                <span className="absolute bottom-5 left-5 text-sm font-semibold text-white">
                  Rayal Consulting Group
                </span>
              </div>

              <div className="p-7 md:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p.icon className="h-8 w-8 text-[#13226E]" />

                    <h2 className="mt-4 text-2xl font-bold leading-tight text-[#0A1649] transition-colors group-hover:text-[#13226E] md:text-3xl">
                      {p.name}
                    </h2>
                  </div>

                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#E4A10A]/15 text-[#13226E] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#E4A10A]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-5 h-1 w-14 rounded-full bg-[#E4A10A] transition-all duration-300 group-hover:w-24" />

                <p className="mt-5 leading-8 text-gray-600">
                  {p.description}
                </p>

                <div className="mt-7">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#13226E]">
                    Nos domaines de compétence
                  </p>

                  <ul className="flex flex-wrap gap-2">
                    {p.domains.slice(0, 3).map((d) => (
                      <li
                        key={d}
                        className="rounded-full border border-[#13226E]/10 bg-[#13226E]/5 px-3 py-2 text-xs font-semibold text-[#13226E]"
                      >
                        {d}
                      </li>
                    ))}

                    {p.domains.length > 3 && (
                      <li className="rounded-full bg-[#E4A10A]/15 px-3 py-2 text-xs font-bold text-[#0A1649]">
                        +{p.domains.length - 3}
                      </li>
                    )}
                  </ul>
                </div>

                <div className="mt-7 flex items-center gap-2 border-t border-gray-100 pt-5 text-sm font-bold text-[#13226E]">
                  Découvrir ce pôle
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </SiteLayout>
  ),
});
