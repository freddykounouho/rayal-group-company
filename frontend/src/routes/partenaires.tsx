import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Handshake } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { partners } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/partenaires")({
  head: () => meta("Partenaires", "Les partenaires de Rayal Group Company."),
  component: () => (
    <SiteLayout>
      <PageHero eyebrow="Partenaires" title="La confiance se construit ensemble" intro="Un écosystème de partenaires techniques, financiers et institutionnels pour renforcer chaque expertise." image={images.partnership} imageAlt="Partenariat professionnel conclu par une poignée de main" />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((p, i) => (
            <div key={p} className="rounded-3xl border bg-card p-7 text-center shadow-card transition-transform hover:-translate-y-1">
              <div className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl font-display text-2xl ${i % 2 ? "bg-accent text-accent-foreground" : "bg-secondary text-primary"}`}>{p[0]}</div>
              <h2 className="mt-5 text-xl">{p}</h2><p className="mt-2 text-xs leading-5 text-muted-foreground">Partenaire du réseau Rayal Group Company</p>
            </div>
          ))}
        </div>
      </Section>
      <Section className="pt-0">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-secondary/65 md:grid-cols-2">
          <img src={images.strategy} alt="Réunion de travail entre partenaires" className="h-full min-h-80 w-full object-cover" />
          <div className="p-8 md:p-10 lg:p-12"><Handshake className="h-8 w-8 text-primary" /><h2 className="mt-5 text-4xl">Construisons une collaboration utile</h2><p className="mt-5 leading-7 text-muted-foreground">Vous partagez notre exigence et souhaitez associer votre expertise à nos projets ? Parlons des synergies possibles.</p><Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">Devenir partenaire <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </Section>
    </SiteLayout>
  ),
});
