
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Eye,
  Target,
  Network,
  ShieldCheck,
  Award,
  Users,
  Leaf,
  CheckCircle2,
} from "lucide-react";
import {
  SiteLayout,
  PageHero,
  Section,
  meta,
} from "@/components/site/SiteLayout";
import { images } from "@/lib/images";

const visionItems = [
  {
    icon: Eye,
    title: "Vision",
    description:
      "Devenir un acteur de référence du développement économique dans la sous-région.",
  },
  {
    icon: Target,
    title: "Mission",
    description:
      "Accompagner nos clients de la conception à la réalisation, avec des solutions intégrées.",
  },
  {
    icon: Network,
    title: "Positionnement",
    description:
      "Mutualiser nos fonctions support et nous appuyer sur un réseau de partenaires qualifiés.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Intégrité",
    description:
      "Agir avec transparence et respecter nos engagements.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Viser la qualité dans chaque étude et chaque réalisation.",
  },
  {
    icon: Users,
    title: "Proximité",
    description:
      "Écouter, comprendre et construire avec nos clients.",
  },
  {
    icon: Leaf,
    title: "Responsabilité",
    description:
      "Privilégier des solutions utiles et durables.",
  },
];

export const Route = createFileRoute("/a-propos")({
  head: () =>
    meta(
      "À propos",
      "Découvrez la vision, la mission et les valeurs de Rayal Group Company."
    ),

  component: () => (
    <SiteLayout>
      <PageHero
        eyebrow="À propos du groupe"
        title="Bâtir des projets utiles pour l'Afrique de l'Ouest"
        intro="Un groupe multisectoriel fondé sur l'expertise, la mutualisation et des partenariats de confiance."
        image={images.office}
        imageAlt="Bureaux modernes et lumineux"
      />

      {/* Présentation du groupe */}
      <Section className="grid items-center gap-12 py-20 md:grid-cols-2">
        <div className="relative">
          <img
            src={images.partnership}
            alt="Poignée de main entre deux partenaires"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
          />

          <div className="absolute -bottom-5 right-5 rounded-2xl border-b-4 border-[#E4A10A] bg-white px-7 py-5 shadow-xl">
            <p className="font-display text-2xl font-bold text-[#13226E]">
              Ensemble
            </p>
            <p className="text-sm text-slate-500">
              Pour aller plus loin
            </p>
          </div>

          <div className="absolute -left-3 -top-3 h-20 w-20 rounded-tl-3xl border-l-4 border-t-4 border-[#E4A10A]" />
        </div>

        <div>
          <p className="eyebrow">Notre raison d'être</p>

          <div className="mt-4 h-1 w-16 rounded-full bg-[#E4A10A]" />

          <h2 className="mt-6 text-4xl font-bold leading-tight text-[#0A1649] md:text-5xl">
            Relier les compétences pour créer de la valeur
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Rayal Group Company réunit des expertises complémentaires pour
            accompagner les projets de développement avec une approche
            intégrée, pragmatique et proche du terrain.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Notre organisation favorise la collaboration entre pôles et la
            mobilisation de partenaires qualifiés, notamment pour les
            activités réglementées.
          </p>

          <div className="mt-7 space-y-3">
            {[
              "Une approche multisectorielle",
              "Des compétences complémentaires",
              "Des partenariats de confiance",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E4A10A]" />
                <span className="text-sm font-medium text-[#0A1649]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Vision, mission et positionnement */}
      <section className="bg-[#0A1649] py-20">
        <Section>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
              Notre identité
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
              Une vision, une mission et un engagement
            </h2>

            <p className="mt-5 leading-7 text-white/70">
              Nos orientations guident nos actions et notre manière
              d'accompagner chaque projet.
            </p>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#E4A10A]" />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {visionItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-3xl border border-white/10 bg-white/[0.06] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#E4A10A]/60 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#E4A10A] text-[#0A1649]">
                      <Icon className="h-7 w-7" />
                    </span>

                    <span className="text-3xl font-bold text-white/15">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-white">
                    {item.title}
                  </h3>

                  <div className="mt-4 h-1 w-12 rounded-full bg-[#E4A10A] transition-all group-hover:w-20" />

                  <p className="mt-5 leading-7 text-white/70">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Section>
      </section>

      {/* Nos valeurs */}
      <Section className="py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Nos valeurs</p>

          <div className="mt-4 h-1 w-16 rounded-full bg-[#E4A10A]" />

          <h2 className="mt-6 text-4xl font-bold leading-tight text-[#0A1649] md:text-5xl">
            Des principes qui guident chaque collaboration
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            Ces valeurs constituent le socle de nos relations avec nos
            clients, nos collaborateurs et nos partenaires.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-3xl border border-[#13226E]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#E4A10A] hover:shadow-xl"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#13226E] text-[#E4A10A] transition-colors group-hover:bg-[#E4A10A] group-hover:text-[#0A1649]">
                  <Icon className="h-7 w-7" />
                </span>

                <h3 className="mt-6 text-xl font-bold text-[#13226E]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Direction */}
      <section className="bg-[#F4F6FC] py-20">
        <Section>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
                Direction
              </p>

              <div className="mt-4 h-1 w-16 rounded-full bg-[#E4A10A]" />

              <h2 className="mt-6 text-4xl font-bold text-[#0A1649] md:text-5xl">
                Une équipe à votre écoute
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-slate-600">
                Une organisation mobilisée pour accompagner vos projets et
                répondre à vos besoins.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Directeur Général", images.heroTeam],
              ["Directeur Administratif & Financier", images.strategy],
              ["Responsable Développement", images.engineering],
            ].map(([role, image]) => (
              <article
                key={role}
                className="overflow-hidden rounded-3xl border border-[#13226E]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={image}
                    alt={role}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 h-1 w-full bg-[#E4A10A]" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#13226E]">
                    Nom à confirmer
                  </h3>

                  <p className="mt-2 text-sm font-medium text-slate-500">
                    {role}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#13226E] px-7 py-4 text-sm font-bold text-white transition-all hover:bg-[#0A1649]"
          >
            Rencontrer notre équipe
            <ArrowRight className="h-4 w-4 text-[#E4A10A]" />
          </Link>
        </Section>
      </section>
    </SiteLayout>
  ),
});
