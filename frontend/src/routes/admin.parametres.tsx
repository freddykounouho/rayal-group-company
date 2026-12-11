
import { createFileRoute } from "@tanstack/react-router";
import {
  Contact,
  Share2,
  Building2,
  Save,
} from "lucide-react";
import {
  AdminHeader,
  adminMeta,
} from "@/components/admin/AdminUI";
import { contact } from "@/lib/data";

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10";

const groups: {
  title: string;
  description: string;
  icon: typeof Contact;
  fields: [string, string, string][];
}[] = [
  {
    title: "Coordonnées",
    description: "Informations permettant aux visiteurs de vous contacter.",
    icon: Contact,
    fields: [
      ["E-mail", contact.email, "contact@exemple.com"],
      ["WhatsApp", contact.whatsapp, "+229 ..."],
      ["Adresse", contact.address, "Adresse de l'entreprise"],
    ],
  },
  {
    title: "Réseaux sociaux",
    description: "Liens vers les profils officiels de l'entreprise.",
    icon: Share2,
    fields: [
      ["Facebook", "", "https://facebook.com/..."],
      ["LinkedIn", "", "https://linkedin.com/company/..."],
      ["Instagram", "", "https://instagram.com/..."],
    ],
  },
  {
    title: "Informations institutionnelles",
    description: "Informations générales affichées sur le site.",
    icon: Building2,
    fields: [
      ["Nom de l'organisation", "Rayal Group Company", "Nom de l'entreprise"],
      [
        "Slogan",
        "Un groupe, six pôles, vingt-deux métiers",
        "Slogan de l'entreprise",
      ],
      [
        "Texte du pied de page",
        "© 2026 Rayal Group Company",
        "Texte du copyright",
      ],
    ],
  },
];

export const Route = createFileRoute("/admin/parametres")({
  head: () => adminMeta("Paramètres du site"),
  component: ParametresPage,
});

function ParametresPage() {
  return (
    <>
      <AdminHeader
        title="Paramètres du site"
        sub="Configurez les coordonnées, les réseaux sociaux et les informations institutionnelles."
      />

      <div className="space-y-6">
        {groups.map((group) => {
          const Icon = group.icon;

          return (
            <section
              key={group.title}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <div className="flex items-center gap-3 border-b border-border p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                  <Icon className="h-5 w-5" />
                </span>

                <div>
                  <h2 className="font-display text-lg font-bold text-foreground">
                    {group.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 p-5 md:grid-cols-2 xl:grid-cols-3">
                {group.fields.map(([label, value, placeholder]) => (
                  <label key={label} className="block space-y-2">
                    <span className="text-sm font-semibold text-foreground">
                      {label}
                    </span>

                    <input
                      type="text"
                      defaultValue={value}
                      placeholder={placeholder}
                      className={inputClass}
                    />
                  </label>
                ))}
              </div>
            </section>
          );
        })}

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Les modifications ne sont pas encore enregistrées en base de données.
          </p>

          <button
            type="button"
            disabled
            title="Enregistrement à connecter au backend"
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground opacity-60"
          >
            <Save className="h-4 w-4" />
            Enregistrer
          </button>
        </div>
      </div>
    </>
  );
}
