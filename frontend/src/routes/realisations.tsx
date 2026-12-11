
import { createFileRoute } from "@tanstack/react-router";
import { MapPin, BriefcaseBusiness } from "lucide-react";
import {
  SiteLayout,
  PageHero,
  Section,
  meta,
} from "@/components/site/SiteLayout";
import { projects } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/realisations")({
  head: () =>
    meta(
      "Réalisations",
      "Découvrez les projets et références de Rayal Consulting Group."
    ),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Nos réalisations"
        title="Des projets qui parlent d'eux-mêmes"
        intro="Un aperçu de nos interventions et références au service des entreprises, institutions et territoires."
        image={images.architecture}
        imageAlt="Immeubles contemporains vus depuis le sol"
      />

      <Section className="py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
            Nos références
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#0A1649] md:text-4xl">
            Des engagements concrétisés
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Découvrez un aperçu des projets qui illustrent notre engagement,
            notre savoir-faire et notre capacité à intervenir dans différents
            secteurs d'activité.
          </p>
        </div>

        <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#13226E]/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E4A10A]/15 text-[#13226E]">
              <BriefcaseBusiness className="h-5 w-5" />
            </span>

            <div>
              <p className="font-bold text-[#0A1649]">
                Nos projets
              </p>
              <p className="text-xs text-gray-500">
                Références du groupe
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[#13226E]/5 px-4 py-2 text-sm font-bold text-[#13226E]">
            {projects.length} projet{projects.length > 1 ? "s" : ""}
          </span>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group overflow-hidden rounded-3xl border border-[#13226E]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#E4A10A]/60 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1649]/55 via-transparent to-transparent" />

                <span className="absolute right-4 top-4 rounded-full border border-white/30 bg-[#0A1649]/90 px-4 py-2 text-xs font-bold text-white">
                  {p.year}
                </span>

                <span className="absolute bottom-4 left-4 rounded-full bg-[#E4A10A] px-3 py-1.5 text-xs font-bold text-[#0A1649]">
                  {p.pole}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-4 h-1 w-12 rounded-full bg-[#E4A10A] transition-all duration-300 group-hover:w-20" />

                <h2 className="text-xl font-bold leading-snug text-[#0A1649] transition-colors group-hover:text-[#13226E]">
                  {p.title}
                </h2>

                <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-5 text-sm text-gray-500">
                  <MapPin className="h-4 w-4 shrink-0 text-[#E4A10A]" />
                  <span>{p.place}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[#13226E]/20 p-12 text-center">
            <BriefcaseBusiness className="mx-auto h-10 w-10 text-[#E4A10A]" />
            <h3 className="mt-4 text-xl font-bold text-[#0A1649]">
              Aucun projet à afficher pour le moment
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Nos réalisations seront présentées ici prochainement.
            </p>
          </div>
        )}
      </Section>
    </SiteLayout>
  );
}
