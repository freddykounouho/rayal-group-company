
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Handshake, Network, Sparkles } from "lucide-react";
import {
  SiteLayout,
  PageHero,
  Section,
  meta,
} from "@/components/site/SiteLayout";
import { partners } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/partenaires")({
  head: () =>
    meta(
      "Partenaires",
      "Les partenaires de RAYAL CONSULTING GROUP."
    ),
  component: Partners,
});

function Partners() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Notre réseau"
        title="La confiance se construit ensemble"
        intro="Un écosystème de partenaires techniques, financiers et institutionnels pour renforcer chaque expertise et accompagner durablement nos projets."
        image={images.partnership}
        imageAlt="Partenariat professionnel conclu par une poignée de main"
      />

      <Section>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
            Un réseau de confiance
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#13226E] md:text-4xl">
            Des collaborations qui créent de la valeur
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">
            Nous développons des relations solides avec des organisations
            qui partagent notre vision de l'innovation, de la performance
            et du développement durable.
          </p>
        </div>

        {partners.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((partner, i) => (
              <div
                key={partner}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E4A10A]/60 hover:shadow-xl"
              >
                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-[#E4A10A] transition-transform duration-300 group-hover:scale-x-100" />

                <div
                  className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl font-display text-2xl font-bold ${
                    i % 2 === 0
                      ? "bg-[#13226E] text-white"
                      : "bg-[#E4A10A]/15 text-[#13226E]"
                  }`}
                >
                  {partner[0]}
                </div>

                <h2 className="mt-5 text-lg font-bold text-[#0A1649]">
                  {partner}
                </h2>

                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  Partenaire du réseau RAYAL CONSULTING GROUP
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 px-6 py-12 text-center">
            <Network className="mx-auto h-10 w-10 text-[#E4A10A]" />
            <p className="mt-4 font-semibold text-[#13226E]">
              Notre réseau de partenaires sera bientôt présenté ici.
            </p>
          </div>
        )}
      </Section>

      <Section className="pt-0">
        <div className="grid overflow-hidden rounded-[2rem] bg-[#0A1649] md:grid-cols-2">
          <div className="relative min-h-80">
            <img
              src={images.strategy}
              alt="Réunion de travail entre partenaires"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1649]/50 to-transparent" />
          </div>

          <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#E4A10A]/15 text-[#E4A10A]">
              <Handshake className="h-7 w-7" />
            </div>

            <span className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
              Rejoignez notre réseau
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl">
              Construisons une collaboration utile
            </h2>

            <p className="mt-5 leading-7 text-white/75">
              Vous partagez notre exigence et souhaitez associer votre
              expertise à nos projets ? Échangeons sur les possibilités
              de collaboration et les synergies à développer.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#E4A10A] px-7 py-3.5 text-sm font-bold text-[#0A1649] transition-all hover:bg-white"
            >
              Devenir partenaire
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mt-8 flex items-center gap-2 text-xs text-white/50">
              <Sparkles className="h-4 w-4 text-[#E4A10A]" />
              Ensemble, créons de nouvelles opportunités.
            </div>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
