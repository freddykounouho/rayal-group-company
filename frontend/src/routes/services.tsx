
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import {
  SiteLayout,
  PageHero,
  Section,
  meta,
} from "@/components/site/SiteLayout";
import { services } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/services")({
  head: () =>
    meta(
      "Services et solutions",
      "Découvrez les services proposés par Rayal Consulting Group."
    ),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services & solutions"
        title="Des réponses concrètes à vos enjeux"
        intro="Des prestations adaptées à vos besoins, aux capacités du groupe et aux réalités de chaque projet."
        image={images.office}
        imageAlt="Espace de travail professionnel lumineux"
      />

      <Section className="py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
            Ce que nous proposons
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#0A1649] md:text-4xl">
            Nos services et solutions
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            De l'étude à la réalisation, nos équipes mettent leurs
            compétences à votre disposition pour vous accompagner à chaque
            étape de vos projets.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="group grid overflow-hidden rounded-3xl border border-[#13226E]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E4A10A]/60 hover:shadow-xl sm:grid-cols-[180px_1fr]"
            >
              <div className="relative min-h-[190px] overflow-hidden sm:min-h-full">
                <img
                  src={s.image}
                  alt={s.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1649]/60 to-transparent" />

                <span className="absolute bottom-4 left-4 grid h-10 w-10 place-items-center rounded-xl border border-white/30 bg-[#0A1649]/80 text-white">
                  <BriefcaseBusiness className="h-5 w-5" />
                </span>
              </div>

              <div className="flex flex-col p-6 md:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#13226E]">
                    {s.pole}
                  </p>

                  <span className="font-display text-2xl font-bold text-[#E4A10A]/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-4 h-1 w-12 rounded-full bg-[#E4A10A] transition-all group-hover:w-20" />

                <h2 className="mt-5 text-xl font-bold leading-snug text-[#0A1649] md:text-2xl">
                  {s.title}
                </h2>

                <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                  {s.desc}
                </p>

                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-2 self-start text-sm font-bold text-[#13226E] transition-colors hover:text-[#E4A10A]"
                >
                  Demander des informations
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="pb-16 pt-0 md:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0A1649] p-8 text-white md:p-12 lg:p-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#E4A10A]/20" />
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#E4A10A]/20" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
                Besoin sur mesure
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                Votre besoin ne figure pas dans la liste ?
              </h2>

              <p className="mt-4 leading-8 text-white/75">
                Notre approche multisectorielle nous permet de construire
                une réponse adaptée à vos objectifs et aux particularités
                de votre projet.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E4A10A] px-7 py-4 text-sm font-bold text-[#0A1649] transition-all hover:bg-white"
            >
              Parlons-en
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
