
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { SiteLayout, Section, meta } from "@/components/site/SiteLayout";
import { poles, news, projects } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Accueil",
      "Groupe multisectoriel d'ingénierie, de conseil, de commerce et de développement économique au Togo, au Bénin et à l'international."
    ),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="bg-hero grid-lines">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white shadow-card backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              Lomé · Cotonou · International
            </div>

            <h1 className="mt-7 text-balance text-5xl font-bold leading-[1.04] text-white md:text-6xl lg:text-[4.5rem]">
              Des expertises réunies.{" "}
              <em className="font-semibold not-italic text-accent">
                Des projets qui prennent vie.
              </em>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
              RAYAL CONSULTING GROUP accompagne institutions, entreprises et
              collectivités, de la première idée à la réalisation concrète.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/poles"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-[#0A1649] shadow-card transition-transform hover:-translate-y-0.5 hover:bg-[#F0B52E]"
              >
                Découvrir nos expertises
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                Parler de votre projet
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
              {[
                "Solutions intégrées",
                "Partenaires qualifiés",
                "Ancrage régional",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl md:mx-0">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-accent/70" />

            <img
              src={images.architecture}
              alt="Architecture contemporaine illustrant les projets du groupe"
              className="relative aspect-[4/4.6] w-full rounded-[2rem] object-cover shadow-soft"
            />

            <div className="absolute -bottom-6 -left-4 right-8 rounded-3xl border border-border/60 bg-card/95 p-5 shadow-soft backdrop-blur sm:-left-8 sm:right-auto sm:min-w-72">
              <div className="flex items-center gap-5">
                <span className="font-display text-5xl text-primary">22</span>
                <div>
                  <p className="font-bold">domaines d'activité</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    réunis au sein de 6 pôles complémentaires
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute right-4 top-4 rounded-full bg-card/90 px-4 py-2 text-xs font-bold text-primary shadow-card backdrop-blur">
              L'expertise en action
            </div>
          </div>
        </div>
      </section>

      {/* CHIFFRES CLÉS */}
      <div className="border-y bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x px-5 lg:grid-cols-4 lg:px-8">
          {[
            ["06", "Pôles stratégiques"],
            ["22", "Domaines d'expertise"],
            ["02", "Pays d'implantation"],
            ["360°", "Accompagnement projet"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`px-4 py-7 text-center md:py-9 ${
                index === 2 ? "border-t lg:border-t-0" : ""
              }`}
            >
              <p className="font-display text-3xl text-primary md:text-4xl">
                {value}
              </p>
              <p className="mt-2 text-xs font-semibold text-muted-foreground md:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* PÔLES D'EXPERTISE */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">Nos pôles d'expertise</p>
            <h2 className="mt-4 max-w-2xl text-balance text-4xl font-medium md:text-5xl">
              Une vision globale, des métiers complémentaires
            </h2>
          </div>

          <Link
            to="/domaines"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-accent"
          >
            Explorer les 22 domaines
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {poles.map((pole) => (
            <Link
              key={pole.slug}
              to="/poles/$slug"
              params={{ slug: pole.slug }}
              className="group overflow-hidden rounded-3xl border border-border/70 bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="relative overflow-hidden">
                <img
                  src={pole.image}
                  alt={pole.name}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl bg-card/95 text-primary shadow-card">
                  <pole.icon className="h-5 w-5" />
                </span>
              </div>

              <div className="p-6">
                <p className="text-xs font-bold text-muted-foreground">
                  Pôle 0{pole.n}
                </p>

                <h3 className="mt-2 text-2xl font-medium">{pole.name}</h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {pole.tagline}
                </p>

                <p className="mt-5 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary">
                  Découvrir le pôle
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* NOTRE DIFFÉRENCE */}
      <section className="bg-secondary/55">
        <Section className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <img
              src={images.office}
              alt="Bureaux lumineux de RAYAL CONSULTING GROUP"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft"
            />

            <img
              src={images.partnership}
              alt="Partenariat professionnel"
              className="absolute -bottom-8 -right-3 hidden w-44 rounded-3xl border-8 border-secondary object-cover shadow-card sm:block md:-right-8 lg:w-56"
            />
          </div>

          <div className="md:pl-4">
            <p className="eyebrow">Notre différence</p>

            <h2 className="mt-4 text-balance text-4xl font-medium leading-tight md:text-5xl">
              Un seul partenaire pour faire avancer vos ambitions
            </h2>

            <p className="mt-6 leading-8 text-muted-foreground">
              Nous mutualisons les compétences du groupe et nous entourons de
              partenaires spécialisés pour apporter une réponse juste,
              réaliste et adaptée à chaque projet.
            </p>

            <ul className="mt-7 space-y-4">
              {[
                "Une lecture transversale de vos besoins",
                "Des solutions adaptées aux réalités locales",
                "Un suivi attentif, de l'étude à la mise en œuvre",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-semibold"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-primary">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <Link
              to="/a-propos"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Découvrir le groupe
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Section>
      </section>

      {/* RÉALISATIONS */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">Réalisations</p>
            <h2 className="mt-4 text-4xl font-medium md:text-5xl">
              Des projets ancrés dans le réel
            </h2>
          </div>

          <Link
            to="/realisations"
            className="text-sm font-bold text-primary transition-colors hover:text-accent"
          >
            Voir toutes nos réalisations →
          </Link>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <article key={project.title} className="group">
              <div className="overflow-hidden rounded-3xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-primary">
                {project.pole} · {project.year}
              </p>

              <h3 className="mt-2 text-2xl font-medium">{project.title}</h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {project.place}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* ACTUALITÉS */}
      <section className="bg-muted/70">
        <Section>
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Actualités</p>
              <h2 className="mt-4 text-4xl font-medium md:text-5xl">
                La vie du groupe
              </h2>
            </div>

            <Link
              to="/actualites"
              className="hidden text-sm font-bold text-primary transition-colors hover:text-accent sm:block"
            >
              Toutes les actualités →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {news.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                to="/actualites/$slug"
                params={{ slug: article.slug }}
                className="group overflow-hidden rounded-3xl border bg-card shadow-card"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {article.cat} · {article.date}
                  </p>

                  <h3 className="mt-3 text-xl leading-snug transition-colors group-hover:text-primary">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Section>
      </section>

      {/* APPEL À L'ACTION */}
      <Section>
        <div className="grid overflow-hidden rounded-[2rem] bg-[#0A1649] text-white shadow-soft md:grid-cols-[1.2fr_0.8fr]">
          <div className="p-8 md:p-12 lg:p-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Votre projet commence ici
            </p>

            <h2 className="mt-4 text-balance text-4xl font-medium md:text-5xl">
              Une idée ? Construisons sa suite ensemble.
            </h2>

            <p className="mt-5 max-w-lg leading-7 text-white/80">
              Échangez avec notre équipe pour identifier les expertises et les
              solutions adaptées à vos ambitions.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-[#0A1649] transition-colors hover:bg-[#F0B52E]"
            >
              Nous contacter
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <img
            src={images.heroTeam}
            alt="Équipe professionnelle en réunion"
            className="h-full min-h-72 w-full object-cover object-center"
          />
        </div>
      </Section>
    </SiteLayout>
  );
}
