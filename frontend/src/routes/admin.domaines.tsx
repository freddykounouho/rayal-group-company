import { createFileRoute } from "@tanstack/react-router";
import { AdminHeader, Badge, DataTable, adminMeta } from "@/components/admin/AdminUI";
import { domains } from "@/lib/data";

export const Route = createFileRoute("/admin/domaines")({
  head: () => adminMeta("Domaines"),
  component: () => (
    <>
      <AdminHeader title="Domaines" sub="Chaque domaine est rattaché à un pôle" action="Nouveau domaine" />
      <DataTable cols={["N°", "Domaine", "Pôle", "Statut"]} rows={domains.map((d) => [d.n, <span className="font-semibold">{d.name}</span>, d.pole.name, <Badge v={d.n % 7 === 0 ? "Brouillon" : "Publié"} />])} />
    </>
  ),
});
