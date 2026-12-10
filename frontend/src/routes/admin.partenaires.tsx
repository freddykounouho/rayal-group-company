import { createFileRoute } from "@tanstack/react-router";
import { AdminHeader, Badge, DataTable, adminMeta } from "@/components/admin/AdminUI";
import { partners } from "@/lib/data";

export const Route = createFileRoute("/admin/partenaires")({
  head: () => adminMeta("Partenaires"),
  component: () => (
    <>
      <AdminHeader title="Partenaires" sub="Nom, logo, description et lien" action="Nouveau partenaire" />
      <DataTable cols={["Logo", "Nom", "Lien", "Statut"]} rows={partners.map((p) => [<span className="grid h-9 w-9 place-items-center rounded-full bg-secondary font-display text-primary">{p[0]}</span>, <span className="font-semibold">{p}</span>, <span className="text-muted-foreground">www.exemple.com</span>, <Badge v="Publié" />])} />
    </>
  ),
});
