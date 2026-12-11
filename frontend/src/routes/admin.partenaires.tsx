
import { createFileRoute } from "@tanstack/react-router";
import {
  Handshake,
  CheckCircle2,
  Users,
  ExternalLink,
} from "lucide-react";
import {
  AdminHeader,
  Badge,
  DataTable,
  adminMeta,
} from "@/components/admin/AdminUI";
import { partners } from "@/lib/data";

export const Route = createFileRoute("/admin/partenaires")({
  head: () => adminMeta("Partenaires"),
  component: PartenairesPage,
});

function PartenairesPage() {
  const rows = partners.map((partner) => [
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary font-display font-bold text-primary">
      {partner[0]}
    </span>,
    <span className="font-semibold text-foreground">{partner}</span>,
    <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
      <ExternalLink className="h-4 w-4" />
      Lien à renseigner
    </span>,
    <Badge v="Publié" />,
  ]);

  return (
    <>
      <AdminHeader
        title="Gestion des partenaires"
        sub="Présentez les organisations qui accompagnent Rayal Group Company."
        action="Nouveau partenaire"
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <Handshake className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">
                Total des partenaires
              </p>
              <p className="mt-1 font-display text-2xl font-bold">
                {partners.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">
                Partenaires publiés
              </p>
              <p className="mt-1 font-display text-2xl font-bold">
                {partners.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-5">
          <h2 className="font-display text-lg font-bold text-foreground">
            Liste des partenaires
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Logos, noms et liens des organisations partenaires.
          </p>
        </div>

        <DataTable
          cols={["Logo", "Nom du partenaire", "Lien", "Statut"]}
          rows={rows}
        />
      </section>

      <p className="mt-4 text-xs text-muted-foreground">
        Les liens affichés sont des emplacements à renseigner. La création,
        la modification et la suppression des partenaires seront connectées
        au backend.
      </p>
    </>
  );
}
