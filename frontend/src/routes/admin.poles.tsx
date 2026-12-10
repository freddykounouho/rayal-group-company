import { createFileRoute } from "@tanstack/react-router";
import { AdminHeader, Badge, DataTable, adminMeta } from "@/components/admin/AdminUI";
import { poles } from "@/lib/data";

export const Route = createFileRoute("/admin/poles")({
  head: () => adminMeta("Pôles"),
  component: () => (
    <>
      <AdminHeader title="Pôles" sub="Créer, modifier, publier et ordonner les six pôles" action="Nouveau pôle" />
      <DataTable cols={["Ordre", "Pôle", "Domaines", "Statut"]} rows={poles.map((p) => [<span className="font-display text-lg text-primary">0{p.n}</span>, <span className="font-semibold">{p.name}</span>, p.domains.length, <Badge v="Publié" />])} />
    </>
  ),
});
