import { createFileRoute } from "@tanstack/react-router";
import { AdminHeader, adminMeta } from "@/components/admin/AdminUI";
import { contact } from "@/lib/data";

const f = "w-full rounded-sm border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary";
const groups: [string, [string, string][]][] = [
  ["Coordonnées", [["E-mail", contact.email], ["WhatsApp", contact.whatsapp], ["Adresse", contact.address]]],
  ["Réseaux sociaux", [["Facebook", ""], ["LinkedIn", ""], ["Instagram", ""]]],
  ["Informations institutionnelles", [["Nom de l'organisation", "Rayal Group Company"], ["Slogan", "Un groupe, six pôles, vingt-deux métiers"], ["Texte du pied de page", "© 2026 Rayal Group Company"]]],
];

export const Route = createFileRoute("/admin/parametres")({
  head: () => adminMeta("Paramètres du site"),
  component: () => (
    <>
      <AdminHeader title="Paramètres du site" sub="Coordonnées, réseaux sociaux et pied de page" />
      <div className="space-y-6">
        {groups.map(([t, fields]) => (
          <section key={t} className="rounded-md border bg-card p-6"><h2 className="text-xl">{t}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">{fields.map(([l, v]) => <label key={l} className="space-y-1.5 text-sm"><span className="text-muted-foreground">{l}</span><input defaultValue={v} placeholder="https://…" className={f} /></label>)}</div>
          </section>
        ))}
        <button className="rounded-sm bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground">Enregistrer</button>
      </div>
    </>
  ),
});
