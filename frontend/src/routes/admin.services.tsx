import { createFileRoute } from "@tanstack/react-router";
import { AdminHeader, Badge, DataTable, adminMeta } from "@/components/admin/AdminUI";
import { services } from "@/lib/data";

export const Route = createFileRoute("/admin/services")({
  head: () => adminMeta("Services"),
  component: () => (
    <>
      <AdminHeader title="Services" sub="Offres et prestations commercialisées" action="Nouveau service" />
      <DataTable cols={["Service", "Pôle", "Statut"]} rows={services.map((s, i) => [<span className="font-semibold">{s.title}</span>, s.pole, <Badge v={i === 7 ? "Brouillon" : "Publié"} />])} />
    </>
  ),
});
