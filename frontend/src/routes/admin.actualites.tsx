
import { createFileRoute } from "@tanstack/react-router";
import {
  Newspaper,
  CheckCircle2,
  FileEdit,
} from "lucide-react";
import {
  AdminHeader,
  Badge,
  DataTable,
  adminMeta,
} from "@/components/admin/AdminUI";
import { news } from "@/lib/data";

export const Route = createFileRoute("/admin/actualites")({
  head: () => adminMeta("Actualités"),
  component: ActualitesPage,
});

function ActualitesPage() {
  const publishedNews = news.filter((_, index) => index !== 3);
  const draftNews = news.filter((_, index) => index === 3);

  const rows = news.map((article, index) => [
    <span className="font-semibold text-foreground">
      {article.title}
    </span>,
    <span className="text-sm text-muted-foreground">
      {article.cat}
    </span>,
    <span className="text-sm text-muted-foreground">
      {article.date}
    </span>,
    <Badge v={index === 3 ? "Brouillon" : "Publié"} />,
  ]);

  return (
    <>
      <AdminHeader
        title="Gestion des actualités"
        sub="Créez, organisez et gérez les publications de Rayal Group Company."
        action="Nouvel article"
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <Newspaper className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Total des articles</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {news.length}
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
              <p className="text-sm text-muted-foreground">Articles publiés</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {publishedNews.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <FileEdit className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Brouillons</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {draftNews.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-5">
          <h2 className="font-display text-lg font-bold text-foreground">
            Liste des actualités
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Retrouvez les articles publiés et ceux en attente de publication.
          </p>
        </div>

        <DataTable
          cols={["Titre de l'article", "Catégorie", "Date", "Statut"]}
          rows={rows}
        />
      </section>

      <p className="mt-4 text-xs text-muted-foreground">
        La création, la prévisualisation, la modification et la suppression
        des articles seront connectées au backend.
      </p>
    </>
  );
}
