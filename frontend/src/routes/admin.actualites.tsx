import { createFileRoute } from "@tanstack/react-router";
import { AdminHeader, Badge, DataTable, adminMeta } from "@/components/admin/AdminUI";
import { news } from "@/lib/data";

export const Route = createFileRoute("/admin/actualites")({
  head: () => adminMeta("Actualités"),
  component: () => (
    <>
      <AdminHeader title="Actualités" sub="Créer, prévisualiser, publier et supprimer des articles" action="Nouvel article" />
      <DataTable cols={["Titre", "Catégorie", "Date", "Statut"]} rows={news.map((n, i) => [<span className="font-semibold">{n.title}</span>, n.cat, n.date, <Badge v={i === 3 ? "Brouillon" : "Publié"} />])} />
    </>
  ),
});
