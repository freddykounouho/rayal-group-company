import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero, meta } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/mentions-legales")({
  head: () => meta("Mentions légales et confidentialité", "Mentions légales et politique de confidentialité de Rayal Group Company."),
  component: () => (
    <SiteLayout>
      <PageHero eyebrow="Informations légales" title="Mentions légales & confidentialité" />
      <div className="mx-auto max-w-3xl space-y-10 px-5 py-16">
        {[["Éditeur du site", "Rayal Group Company — Agoè Minamadou, Lomé (Togo). Informations d'immatriculation à fournir."], ["Hébergement", "Hébergeur à préciser."], ["Données personnelles", "Les données collectées via le formulaire de contact sont limitées au strict nécessaire et accessibles uniquement aux personnes habilitées."], ["Vos droits", "Vous pouvez demander l'accès, la rectification ou la suppression de vos données en écrivant à Rayal.GC@gmail.com."]].map(([t, d]) => (
          <section key={t}><h2 className="text-2xl">{t}</h2><p className="mt-3 text-muted-foreground">{d}</p></section>
        ))}
      </div>
    </SiteLayout>
  ),
});
