
import { createFileRoute } from "@tanstack/react-router";
import {
  FolderKanban,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import {
  AdminHeader,
  Badge,
  DataTable,
  adminMeta,
} from "@/components/admin/AdminUI";
import { projects } from "@/lib/data";

export const Route = createFileRoute("/admin/realisations")({
  head: () => adminMeta("Réalisations"),
  component: RealisationsPage,
});

function RealisationsPage() {
  const rows = projects.map((project) => [
    <span className="font-semibold text-foreground">
      {project.title}
    </span>,
    <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
      <MapPin className="h-4 w-4 shrink-0" />
      {project.place}
    </span>,
    <span className="text-sm text-muted-foreground">
      {project.year}
    </span>,
    <span className="text-sm text-muted-foreground">
      {project.pole}
    </span>,
    <Badge v="Publié" />,
  ]);

  return (
    <>
      <AdminHeader
        title="Gestion des réalisations"
        sub="Présentez les projets et références de Rayal Group Company."
        action="Nouvelle réalisation"
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <FolderKanban className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">
                Total des réalisations
              </p>
              <p className="mt-1 font-display text-2xl font-bold">
                {projects.length}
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
                Réalisations publiées
              </p>
              <p className="mt-1 font-display text-2xl font-bold">
                {projects.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-5">
          <h2 className="font-display text-lg font-bold text-foreground">
            Liste des réalisations
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Projets réalisés, lieux d'intervention et pôles concernés.
          </p>
        </div>

        <DataTable
          cols={["Nom du projet", "Lieu", "Période", "Pôle", "Statut"]}
          rows={rows}
        />
      </section>

      <p className="mt-4 text-xs text-muted-foreground">
        La création, la modification, la gestion des visuels et la suppression
        des réalisations seront connectées au backend.
      </p>
    </>
  );
}
