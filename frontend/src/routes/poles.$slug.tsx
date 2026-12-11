
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";
import {
  SiteLayout,
  PageHero,
  Section,
  meta,
} from "@/components/site/SiteLayout";
import { poles, services } from "@/lib/data";

export const Route = createFileRoute("/poles/$slug")({
  loader: ({ params }) => {
    const pole = poles.find((p) => p.slug === params.slug);
    if (!pole) throw notFound();
    return pole;
  },

  head: ({ loaderData }) =>
    meta(
      loaderData?.name ?? "Pôle",
      loaderData?.description ?? "Pôle d'activité"
    ),

  component: PolePage,
});

function PolePage() {
  const p = Route.useLoaderData();
  const svc = services.filter((s) => s.pole === p.name);

  return (
    <SiteLayout>
      <PageHero
        eyebrow={`Pôle 0${p.n} — Nos expertises`}
        title={p.name}
        intro={p.description}
        image={p.image}
        imageAlt={p.name}
      />

      <Section className="py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="max-w-3xl">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
                Notre savoir-faire
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0A1649] md:text-4xl">
                Nos domaines d'expertise
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Découvrez les différents domaines d'intervention de notre pôle
                et les compétences que nous mobilisons pour répondre aux
                exigences de vos projets.
              </p>
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {p.domains.map((d, i) => (
                <div
                  key={d}
                  className="group rounded-3xl border border-[#13226E]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E4A10A]/60 hover:shadow-lg"
                >
                  <span className="font-display text-4xl font-bold text-[#E4A10A]/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="mt-5 h-1 w-12 rounded-full bg-[#E4A10A] transition-all group-hover:w-20" />

                  <h3 className="mt-5 text-xl font-bold leading-snug text-[#0A1649]">
                    {d}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    Une expertise mobilisable selon les besoins spécifiques
                    de votre projet.
                  </p>
                </div>
              ))}
            </div>

            {svc.length > 0 && (
              <div className="mt-16">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
                  Nos solutions
                </span>

                <h2 className="mt-4 text-3xl font-bold text-[#0A1649]">
                  Services associés
                </h2>

                <p className="mt-4 max-w-2xl leading-8 text-gray-600">
                  Nous proposons des services adaptés aux besoins de nos
                  clients et aux spécificités de chaque projet.
                </p>

                <div className="mt-8 space-y-4">
                  {svc.map((s) => (
                    <Link
                      to="/services"
                      key={s.title}
                      className="group flex gap-5 rounded-2xl border border-[#13226E]/10 bg-white p-6 transition-all hover:border-[#E4A10A]/60 hover:shadow-md"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#E4A10A]/15 text-[#13226E]">
                        <CheckCircle2 className="h-5 w-5" />
                      </span>

                      <div className="flex-1">
                        <p className="font-bold text-[#0A1649]">
                          {s.title}
                        </p>

                        <p className="mt-2 text-sm leading-7 text-gray-600">
                          {s.desc}
                        </p>
                      </div>

                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#13226E] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="h-fit rounded-3xl border border-[#13226E]/10 bg-[#0A1649] p-7 text-white shadow-lg lg:sticky lg:top-28">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
              Découvrez également
            </span>

            <h3 className="mt-4 text-2xl font-bold">
              Nos autres pôles
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Explorez nos autres domaines d'expertise et découvrez
              l'ensemble de nos compétences.
            </p>

            <ul className="mt-6 divide-y divide-white/15">
              {poles
                .filter((x) => x.slug !== p.slug)
                .map((x) => (
                  <li key={x.slug}>
                    <Link
                      to="/poles/$slug"
                      params={{ slug: x.slug }}
                      className="flex items-center justify-between gap-3 py-4 text-sm font-semibold text-white/90 transition-colors hover:text-[#E4A10A]"
                    >
                      <span>{x.name}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </li>
                ))}
            </ul>

            <div className="mt-7 border-t border-white/15 pt-7">
              <p className="text-sm leading-7 text-white/75">
                Vous avez un projet ? Notre équipe est disponible pour
                étudier vos besoins et vous accompagner.
              </p>

              <Link
                to="/contact"
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#E4A10A] px-5 py-3 text-center text-sm font-bold text-[#0A1649] transition-colors hover:bg-white"
              >
                Échanger sur votre projet
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </Section>
    </SiteLayout>
  );
}
