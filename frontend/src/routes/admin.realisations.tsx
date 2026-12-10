import { createFileRoute } from "@tanstack/react-router";
import { AdminHeader, Badge, DataTable, adminMeta } from "@/components/admin/AdminUI";
import { projects } from "@/lib/data";

export const Route = createFileRoute("/admin/realisations")({
  head: () => adminMeta("Réalisations"),
  component: () => (
    <>
      <AdminHeader title="Réalisations" sub="Projets et références avec visuels" action="Nouvelle réalisation" />
      <DataTable cols={["Projet", "Lieu", "Période", "Pôle", "Statut"]} rows={projects.map((p) => [<span className="font-semibold">{p.title}</span>, p.place, p.year, p.pole, <Badge v="Publié" />])} />
    </>
  ),
});
