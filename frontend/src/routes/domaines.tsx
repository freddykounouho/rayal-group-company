
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Layers3 } from "lucide-react";
import {
  SiteLayout,
  PageHero,
  Section,
  meta,
} from "@/components/site/SiteLayout";
import { domains, poles } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/domaines")({
  head: () =>
    meta(
      "Domaines d'activité",
      "Découvrez les vingt-deux domaines d'activité de Rayal Consulting Group."
    ),
  component: Page,
});

function Page() {
  const [f, setF] = useState<string | null>(null);

  const list = f
    ? domains.filter((d) => d.pole.slug === f)
    : domains;

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Domaines d'intervention"
        title="Vingt-deux domaines d'expertise"
        intro="Une diversification maîtrisée, organisée autour de six pôles et appuyée par des compétences complémentaires pour accompagner vos projets."
        image={images.strategy}
        imageAlt="Équipe de conseil travaillant sur une étude"
      />

      <Section className="py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
            Notre champ d'action
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#0A1649] md:text-4xl">
            Explorez nos domaines d'activité
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Sélectionnez un pôle pour découvrir les domaines qui lui sont
            rattachés. Chaque domaine bénéficie de compétences adaptées aux
            besoins de vos projets.
          </p>
        </div>

        <div className="rounded-3xl border border-[#13226E]/10 bg-white p-5 shadow-sm md:p-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold text-[#0A1649]">
                Filtrer par pôle
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Choisissez un domaine d'expertise.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 self-start rounded-full bg-[#E4A10A]/15 px-4 py-2 text-sm font-bold text-[#0A1649]">
              <Layers3 className="h-4 w-4" />
              {list.length} domaine{list.length > 1 ? "s" : ""}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => setF(null)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                !f
                  ? "bg-[#13226E] text-white shadow-md"
                  : "border border-[#13226E]/10 bg-white text-[#13226E] hover:border-[#E4A10A] hover:bg-[#E4A10A]/10"
              }`}
            >
              Tous les domaines
            </button>

            {poles.map((p) => (
              <button
                key={p.slug}
                onClick={() => setF(p.slug)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  f === p.slug
                    ? "bg-[#13226E] text-white shadow-md"
                    : "border border-[#13226E]/10 bg-white text-[#13226E] hover:border-[#E4A10A] hover:bg-[#E4A10A]/10"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => (
            <Link
              to="/poles/$slug"
              params={{ slug: d.pole.slug }}
              key={d.name}
              className="group overflow-hidden rounded-3xl border border-[#13226E]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#E4A10A]/60 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-[#13226E]/5">
                  <img
                    src={d.pole.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <span className="font-display text-3xl font-bold text-[#E4A10A]/80">
                  {String(d.n).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-7 h-1 w-10 rounded-full bg-[#E4A10A] transition-all duration-300 group-hover:w-20" />

              <h3 className="mt-5 text-xl font-bold leading-snug text-[#0A1649] transition-colors group-hover:text-[#13226E]">
                {d.name}
              </h3>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
                <p className="text-xs font-semibold leading-5 text-gray-500">
                  {d.pole.name}
                </p>

                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#E4A10A]/15 text-[#13226E] transition-all group-hover:bg-[#E4A10A]">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {list.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-[#13226E]/20 p-10 text-center">
            <p className="font-semibold text-[#0A1649]">
              Aucun domaine trouvé pour ce pôle.
            </p>
          </div>
        )}
      </Section>
    </SiteLayout>
  );
}
