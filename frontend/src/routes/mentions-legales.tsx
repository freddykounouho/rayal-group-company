
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Server,
  ShieldCheck,
  UserCheck,
  Mail,
  FileText,
} from "lucide-react";
import {
  SiteLayout,
  PageHero,
  Section,
  meta,
} from "@/components/site/SiteLayout";

export const Route = createFileRoute("/mentions-legales")({
  head: () =>
    meta(
      "Mentions légales et confidentialité",
      "Mentions légales et politique de confidentialité de RAYAL CONSULTING GROUP."
    ),
  component: LegalPage,
});

const legalSections = [
  {
    icon: Building2,
    number: "01",
    title: "Éditeur du site",
    content:
      "RAYAL CONSULTING GROUP — Agoè Minamadou, Lomé (Togo).",
    note: "Les informations relatives à l'immatriculation de l'entreprise restent à compléter.",
  },
  {
    icon: Server,
    number: "02",
    title: "Hébergement",
    content: "Hébergeur à préciser.",
    note: "Le nom et les coordonnées de l'hébergeur seront ajoutés après confirmation du prestataire retenu.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Données personnelles",
    content:
      "Les données collectées via le formulaire de contact sont limitées au strict nécessaire et accessibles uniquement aux personnes habilitées.",
    note: "Les données doivent être utilisées uniquement dans le cadre du traitement des demandes reçues.",
  },
  {
    icon: UserCheck,
    number: "04",
    title: "Vos droits",
    content:
      "Vous pouvez demander l'accès, la rectification ou la suppression de vos données personnelles en écrivant à RAYAL CONSULTING GROUP.",
    note: "Pour toute demande relative à vos données personnelles, contactez-nous à l'adresse suivante :",
  },
];

function LegalPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Transparence et confiance"
        title="Mentions légales & confidentialité"
        intro="Retrouvez les informations relatives à l'éditeur du site, à son hébergement et à la gestion de vos données personnelles."
      />

      <Section>
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 rounded-3xl border border-[#E4A10A]/30 bg-[#E4A10A]/10 p-6 md:p-8">
            <div className="flex items-start gap-4">
              <FileText className="mt-1 h-6 w-6 shrink-0 text-[#13226E]" />
              <div>
                <h2 className="text-lg font-bold text-[#13226E]">
                  Informations générales
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Cette page présente les principales informations légales
                  et les engagements de RAYAL CONSULTING GROUP concernant
                  la confidentialité des données transmises sur son site.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {legalSections.map((item) => {
              const Icon = item.icon;

              return (
                <section
                  key={item.number}
                  className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#E4A10A]/50 hover:shadow-md md:p-8"
                >
                  <div className="flex items-start gap-5">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#13226E] text-[#E4A10A]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-bold tracking-widest text-[#E4A10A]">
                          {item.number}
                        </span>
                        <h2 className="text-xl font-bold text-[#13226E] md:text-2xl">
                          {item.title}
                        </h2>
                      </div>

                      <p className="mt-4 text-sm leading-7 text-slate-700">
                        {item.content}
                      </p>

                      <p className="mt-3 text-xs leading-6 text-slate-500">
                        {item.note}
                      </p>

                      {item.number === "04" && (
                        <a
                          href="mailto:Rayal.GC@gmail.com"
                          className="mt-3 inline-flex items-center gap-2 break-all text-sm font-bold text-[#13226E] transition-colors hover:text-[#E4A10A]"
                        >
                          <Mail className="h-4 w-4 shrink-0" />
                          Rayal.GC@gmail.com
                        </a>
                      )}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-10 rounded-3xl bg-[#0A1649] p-7 text-white md:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
              Une question ?
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              Besoin d'informations complémentaires ?
            </h2>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Notre équipe reste disponible pour répondre à vos questions
              concernant le site et la gestion de vos données personnelles.
            </p>

            <a
              href="mailto:Rayal.GC@gmail.com"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E4A10A] px-6 py-3 text-sm font-bold text-[#0A1649] transition-colors hover:bg-white"
            >
              Nous écrire
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
